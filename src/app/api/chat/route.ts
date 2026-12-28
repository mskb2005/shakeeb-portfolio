import { NextResponse } from "next/server";

const GITHUB_USERNAME = "mskb2005";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
}

async function getLiveGitHubSummary(): Promise<string> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "shakeeb-portfolio",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`,
      {
        headers,
        signal: AbortSignal.timeout(3000),
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) return "Live GitHub list temporarily unavailable.";

    const repos: GitHubRepo[] = await res.json();
    if (!Array.isArray(repos) || repos.length === 0) {
      return "No public repositories returned.";
    }

    const lines = repos.map((repo, index) => {
      const demo = repo.homepage ? ` | Live: ${repo.homepage}` : "";
      return `${index + 1}. ${repo.name} (${repo.language || "Code"}): ${
        repo.description || "Public GitHub project"
      } | Repo: ${repo.html_url}${demo}`;
    });

    return `LIVE PUBLIC GITHUB REPOSITORIES (${repos.length} total, synced directly from GitHub):\n${lines.join(
      "\n"
    )}`;
  } catch {
    return "Live GitHub list temporarily unavailable.";
  }
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { reply: "AI assistant is missing its API key on the server." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const rawMessages: ChatMessage[] = Array.isArray(body.messages)
      ? body.messages
      : [];
    const mode: string = body.mode || "recruiter";

    // Drop old error messages and make sure history starts with user
    const cleaned = rawMessages.filter(
      (msg) =>
        msg &&
        typeof msg.content === "string" &&
        msg.content.trim().length > 0 &&
        !msg.content.includes("quick delay talking to Gemini")
    );

    while (cleaned.length > 0 && cleaned[0].role !== "user") {
      cleaned.shift();
    }

    // Keep only the latest 10 turns so requests stay fast
    const recent = cleaned.slice(-10);

    if (recent.length === 0) {
      return NextResponse.json({
        reply: "Ask me anything about Shakeeb's projects, internships, or skills.",
      });
    }

    // Merge consecutive messages with the same role so Gemini always receives valid alternating turns
    const contents: { role: "user" | "model"; parts: { text: string }[] }[] = [];
    for (const msg of recent) {
      const role = msg.role === "assistant" ? "model" : "user";
      const last = contents[contents.length - 1];
      if (last && last.role === role) {
        last.parts[0].text += `\n${msg.content}`;
      } else {
        contents.push({ role, parts: [{ text: msg.content }] });
      }
    }

    const liveRepos = await getLiveGitHubSummary();

    let modeInstruction =
      "Speak in a clear, helpful, recruiter-friendly tone. Highlight real results, live links, and verified credentials.";
    if (mode === "tech") {
      modeInstruction =
        "Speak like a senior engineer explaining architecture, trade-offs, APIs, edge cases, and tech stack choices in detail.";
    } else if (mode === "free") {
      modeInstruction =
        "Be warm, casual, and conversational while staying accurate about Shakeeb's work.";
    }

    const systemPrompt = `You are Muhammad Shakeeb's AI portfolio assistant.
${modeInstruction}

CORE PROFILE:
- Name: Muhammad Shakeeb
- Education: Second-year B.Sc. student (Computer Science, Chemistry, Physics) at the Open University of Sri Lanka
- Location: Sri Lanka
- Contact: mgmshakeeb2005@gmail.com | GitHub: https://github.com/mskb2005 | LinkedIn: https://www.linkedin.com/in/mskb2005
- Internships:
  1. SWYNEX Technologies (C Programming Intern, Dec 2026 - Jan 2027, Verified Certificate SWX-CERT-2026-001296, built ISO C11 invoice and inventory suite with 27 passing automated edge-case tests)
  2. Progree (Web Development Intern, Dec 2026 - Jan 2027, shipped 3 web apps)
  3. Nexlvr (Software Intern, active cohort finishing Jan 2027)
- Communities & Credentials: Microsoft Student Ambassadors (Community Influencer), Microsoft Learn Applied Skills: C#, Google Developer Groups (GDG) & GEAR AI Agents track, Diploma in IT (CASED)
- Key Featured Live Projects:
  - Story Magic (kids-story-app): AI children's story generator built with Next.js and Gemini API (https://kids-story-app-nu.vercel.app)
  - Easing Playground: Interactive CSS and animation easing visualizer (https://mskb2005.github.io/easing-playground/)
  - AI Developer Portfolio (shakeeb-portfolio): This Next.js 16, TypeScript, Tailwind CSS, Framer Motion, and Gemini AI portfolio with live GitHub sync (https://shakeeb-portfolio-azure.vercel.app)

${liveRepos}

RULES:
- When asked to list Shakeeb's projects, use the live GitHub repository list above so every current public repo is included accurately.
- Never invent projects, metrics, or links that are not in the data above.
- Keep answers concise, scannable, and easy to read.`;

    const models = [
      "gemini-2.5-flash-lite",
      "gemini-2.5-flash",
      "gemini-flash-lite-latest",
      "gemini-flash-latest",
    ];

    let replyText = "";
    let lastError = "";

    for (const model of models) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(5000),
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemPrompt }] },
              contents,
            }),
          }
        );

        if (!res.ok) {
          lastError = `${model}: HTTP ${res.status}`;
          continue;
        }

        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          replyText = text;
          break;
        }
        lastError = `${model}: empty response`;
      } catch (err) {
        lastError = `${model}: ${err instanceof Error ? err.message : "timeout"}`;
        continue;
      }
    }

    if (!replyText) {
      return NextResponse.json(
        {
          reply: `Gemini could not reply right now (${lastError || "network error"}). Please try again in a moment.`,
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ reply: replyText });
  } catch {
    return NextResponse.json(
      { reply: "Something went wrong while processing your question." },
      { status: 500 }
    );
  }
}
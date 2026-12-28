import { NextResponse } from "next/server";

export const maxDuration = 60;

const GITHUB_USERNAME = "mskb2005";
const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTXzJkXvk4ukBWdV3d0DbKP_C00M6W1CMUxlk28NMQ2Mu-BRdvF3aV1zuJcjmOu_lCAtYNPQb1I6d/pub?gid=0&single=true&output=csv";

const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.6-flash",
  "gemini-3.8-flash",
];

type IncomingMsg = {
  role?: string;
  content?: string;
  text?: string;
};

async function fetchGitHubSummary(): Promise<string> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20`,
      {
        headers,
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(3500),
      }
    );

    if (!res.ok) return "";
    const repos = (await res.json()) as Array<{
      name: string;
      description: string | null;
      language: string | null;
      html_url: string;
      homepage: string | null;
      stargazers_count: number;
    }>;

    return repos
      .slice(0, 12)
      .map(
        (r) =>
          `- ${r.name} (${r.language || "Code"}, ${r.stargazers_count} stars): ${r.description || "No description"} | ${r.homepage || r.html_url}`
      )
      .join("\n");
  } catch {
    return "";
  }
}

async function fetchSheetSummary(): Promise<string> {
  try {
    const res = await fetch(SHEET_CSV_URL, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return "";
    const csv = await res.text();
    return csv.split(/\r?\n/).slice(0, 20).join("\n");
  } catch {
    return "";
  }
}

function buildSystemPrompt(mode: string, github: string, sheet: string): string {
  const modeNote =
    mode === "tech"
      ? "Focus on architecture, stack, C11/Next.js engineering choices, and implementation details."
      : mode === "free"
        ? "Answer warmly, naturally, and concisely about anything related to Shakeeb."
        : "Write for a busy recruiter: highlight impact, live projects, internships, verified credentials, and readiness for software/AI internships.";

  return `You are Shakeeb's live AI portfolio guide for Muhammad Shakeeb (second-year B.Sc. Computer Science student at Open University of Sri Lanka, based in Valaichenai, Sri Lanka).
Email: mgmshakeeb2005@gmail.com | GitHub: https://github.com/mskb2005 | LinkedIn: https://www.linkedin.com/in/mskb2005 | Portfolio: https://shakeeb-portfolio-azure.vercel.app | Live Resume: https://shakeeb-portfolio-azure.vercel.app/resume

Mode: ${mode}. ${modeNote}
Keep replies short, clear, and helpful (2 to 4 short sentences or a few concise bullets). Never make up facts.

Live GitHub Repos:
${github || "Unavailable right now; refer to shakeeb-portfolio, easing-playground, kids-story-app, and SWYNEX C11 repos."}

Live Internships & Credentials (Google Sheet CSV):
${sheet || "SWYNEX Technologies (C Programming Intern, SWX-CERT-2026-001296), Progree (Web Development Intern), Nexlvr (Software Intern), Microsoft Student Ambassadors (Community Influencer), Microsoft Learn Applied Skills: C#, GDG Member & GEAR AI Agents Track, CASED Diploma in IT."}`;
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing in environment variables." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const mode = String(body?.mode ?? "recruiter");
    const directMessage = String(body?.message ?? "").trim();

    const rawList: IncomingMsg[] = Array.isArray(body?.messages)
      ? body.messages
      : Array.isArray(body?.history)
        ? body.history
        : [];

    // Filter out error bubbles and convert to Gemini roles
    const cleaned = rawList
      .map((m) => ({
        role: m?.role === "user" ? "user" : "model",
        text: String(m?.content ?? m?.text ?? "").trim(),
      }))
      .filter(
        (m) =>
          m.text &&
          !m.text.startsWith("Gemini could not reply") &&
          !m.text.startsWith("Network issue")
      );

    // Ensure the latest user message is included
    if (
      directMessage &&
      (cleaned.length === 0 ||
        cleaned[cleaned.length - 1].role !== "user" ||
        cleaned[cleaned.length - 1].text !== directMessage)
    ) {
      cleaned.push({ role: "user", text: directMessage });
    }

    // Gemini requires contents to start with a "user" turn
    const firstUserIndex = cleaned.findIndex((m) => m.role === "user");
    const started = firstUserIndex >= 0 ? cleaned.slice(firstUserIndex) : [];

    // Keep last 8 turns and merge consecutive same-role turns
    const recent = started.slice(-8);
    const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
    for (const item of recent) {
      const last = contents[contents.length - 1];
      if (last && last.role === item.role) {
        last.parts[0].text += `\n${item.text}`;
      } else {
        contents.push({ role: item.role as "user" | "model", parts: [{ text: item.text }] });
      }
    }

    if (contents.length === 0) {
      contents.push({ role: "user", parts: [{ text: directMessage || "Hi" }] });
    }

    const [githubSummary, sheetSummary] = await Promise.all([
      fetchGitHubSummary(),
      fetchSheetSummary(),
    ]);

    const systemPrompt = buildSystemPrompt(mode, githubSummary, sheetSummary);
    const errors: string[] = [];

    for (const model of MODELS) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: systemPrompt }],
              },
              contents,
              generationConfig: {
                temperature: 0.6,
                maxOutputTokens: 350,
              },
            }),
            signal: AbortSignal.timeout(15000),
          }
        );

        const data = await res.json();
        if (!res.ok) {
          errors.push(`${model}: HTTP ${res.status}`);
          continue;
        }

        const reply =
          data?.candidates?.[0]?.content?.parts
            ?.map((p: { text?: string }) => p?.text ?? "")
            .join("")
            .trim() || "";

        if (reply) {
          return NextResponse.json({ reply, model });
        }
        errors.push(`${model}: empty response`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "unknown error";
        errors.push(`${model}: ${msg}`);
      }
    }

    return NextResponse.json(
      {
        error: `Gemini could not reply right now (${errors.join(" | ")}). Please try again in a moment.`,
      },
      { status: 502 }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Server error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
import { NextResponse } from "next/server";
import {
  credentials,
  internships,
  profile,
  projects,
  techStack,
} from "../../data/portfolio";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
}

async function getLiveGitHubSummary(): Promise<string> {
  try {
    const res = await fetch(
      "https://api.github.com/users/mskb2005/repos?sort=updated&per_page=100",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "shakeeb-portfolio",
        },
        next: { revalidate: 300 },
      }
    );
    if (!res.ok) return "";
    const repos = await res.json();
    if (!Array.isArray(repos)) return "";

    return repos
      .map(
        (r) =>
          `${r.name} (${r.language || "Code"}${r.homepage ? `, live: ${r.homepage}` : ""}): ${r.description || "Public GitHub project"} [${r.html_url}]`
      )
      .join(" | ");
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawMessages: ChatMessage[] = Array.isArray(body.messages)
      ? body.messages
      : [];
    const chatMode: string = body.mode || "free";

    const firstUserIndex = rawMessages.findIndex((m) => m.role === "user");
    const validHistory =
      firstUserIndex === -1 ? [] : rawMessages.slice(firstUserIndex);

    if (validHistory.length === 0) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json({
        reply: "GEMINI_API_KEY is missing from .env.local.",
      });
    }

    const liveGitHubRepos = await getLiveGitHubSummary();

    const modeRule =
      chatMode === "recruiter"
        ? "Mode: Recruiter Brief. Keep answers sharp, structured, and focused on hiring readiness, internships, and shipped impact."
        : chatMode === "tech"
          ? "Mode: Technical Deep-Dive. Explain architecture, code decisions, Next.js/API design, and ISO C11 testing details clearly."
          : "Mode: Friendly Free Chat. Chat warmly and freely like a real tech peer using your full knowledge.";

    const systemPrompt = `
You are a smart, friendly, human-sounding AI assistant inside ${profile.name}'s developer portfolio.
${modeRule}
Rules:
- Never repeat greetings like "Hey there" once a conversation is already underway.
- Use your full general knowledge for coding, AI, or everyday questions.
- When asked about ${profile.name}, use these verified details:
  * Name: ${profile.name} (${profile.role})
  * Education: Second-year B.Sc. student (Computer Science, Chemistry, Physics) at the Open University of Sri Lanka; completed Diploma in IT at CASED.
  * Location: Sri Lanka (UTC+5:30). Status: ${profile.status}.
  * Featured Case Studies: ${projects.map((p) => `${p.title} (${p.tech.join(", ")}): ${p.tagline}`).join(" | ")}
  * ALL Live GitHub Repositories (auto-synced right now): ${liveGitHubRepos || "Check https://github.com/mskb2005"}
  * Internships: ${internships.map((i) => `${i.company} - ${i.role} (${i.period}, ${i.note})`).join(" | ")}
  * Communities & Credentials: ${credentials.join(", ")}.
  * Tech Stack: ${techStack.join(", ")}.
  * Contact: ${profile.email}, GitHub: ${profile.github}, LinkedIn: ${profile.linkedin}.
`;

    const contents = validHistory.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text }],
    }));

    const models = [
      "gemini-2.5-flash-lite",
      "gemini-flash-lite-latest",
      "gemini-flash-latest",
    ];
    let lastError = "";

    for (const model of models) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(8000),
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemPrompt }] },
              contents,
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return NextResponse.json({ reply, mode: model });
          }
        } else {
          const errText = await res.text();
          lastError = `${model} (${res.status}): ${errText.slice(0, 140)}`;
        }
      } catch (e) {
        lastError = `${model}: timed out or network error`;
        console.error(e);
      }
    }

    return NextResponse.json({
      reply: `Could not reach Gemini right now. Details: ${lastError}`,
    });
  } catch (err) {
    console.error("Chat route error:", err);
    return NextResponse.json(
      { reply: "Server error. Check your VS Code terminal." },
      { status: 500 }
    );
  }
}
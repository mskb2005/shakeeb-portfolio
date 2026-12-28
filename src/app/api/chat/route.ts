export const maxDuration = 60;
import { NextResponse } from "next/server";

const GITHUB_USERNAME = "mskb2005";
const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTXzJkXvk4ukBWdV3d0DbKP_C00M6W1CMUxlk28NMQ2Mu-BRdvF3aV1zuJcjmOu_lCAtYNPQb1I6d/pub?gid=0&single=true&output=csv";

interface RawMessage {
  role?: string;
  content?: string;
  text?: string;
}

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
}

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && next === "\n") i++;
      row.push(cell.trim());
      if (row.some((value) => value.length > 0)) {
        rows.push(row);
      }
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }

  row.push(cell.trim());
  if (row.some((value) => value.length > 0)) {
    rows.push(row);
  }

  return rows;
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

async function getLiveUpdatesSummary(): Promise<string> {
  try {
    const res = await fetch(SHEET_CSV_URL, {
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 300 },
    });

    if (!res.ok) return "";

    const csvText = await res.text();
    const rows = parseCsvRows(csvText);
    if (rows.length <= 1) return "";

    const lines = rows
      .slice(1)
      .filter((cols) => (cols[1] || "").length > 0)
      .map((cols, index) => {
        const type = cols[0] || "Update";
        const title = cols[1] || "";
        const org = cols[2] || "";
        const date = cols[3] || "";
        const status = cols[4] || "";
        const desc = cols[5] || "";
        const link = cols[7] ? ` | Link: ${cols[7]}` : "";
        const id = cols[8] ? ` | ID: ${cols[8]}` : "";
        return `${index + 1}. [${type}] ${title} - ${org} (${date}, ${status}): ${desc}${id}${link}`;
      });

    return `LIVE INTERNSHIPS, CERTIFICATES & CREDENTIALS (synced from Google Sheet):\n${lines.join(
      "\n"
    )}`;
  } catch {
    return "";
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
    const mode: string = body.mode || "recruiter";

    const rawList: RawMessage[] = Array.isArray(body.messages)
      ? body.messages
      : Array.isArray(body.history)
      ? body.history
      : [];

    const normalized = rawList
      .map((msg) => ({
        role: msg?.role === "user" ? "user" : "assistant",
        text:
          typeof msg?.content === "string"
            ? msg.content.trim()
            : typeof msg?.text === "string"
            ? msg.text.trim()
            : "",
      }))
      .filter(
        (msg) =>
          msg.text.length > 0 &&
          !msg.text.includes("quick delay talking to Gemini") &&
          !msg.text.includes("Ask me anything about Shakeeb's projects, internships, or skills.")
      );

    if (typeof body.message === "string" && body.message.trim().length > 0) {
      normalized.push({ role: "user", text: body.message.trim() });
    }

    while (normalized.length > 0 && normalized[0].role !== "user") {
      normalized.shift();
    }

    const recent = normalized.slice(-10);

    if (recent.length === 0) {
      return NextResponse.json({
        reply: "Say hello or ask anything about Shakeeb's projects, internships, or code.",
      });
    }

    const contents: { role: "user" | "model"; parts: { text: string }[] }[] = [];
    for (const msg of recent) {
      const role = msg.role === "assistant" ? "model" : "user";
      const last = contents[contents.length - 1];
      if (last && last.role === role) {
        last.parts[0].text += `\n${msg.text}`;
      } else {
        contents.push({ role, parts: [{ text: msg.text }] });
      }
    }

    const [liveRepos, liveUpdates] = await Promise.all([
      getLiveGitHubSummary(),
      getLiveUpdatesSummary(),
    ]);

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
- Key Featured Live Projects:
  - Story Magic (kids-story-app): AI children's story generator built with Next.js and Gemini API (https://kids-story-app-nu.vercel.app)
  - Easing Playground: Interactive CSS and animation easing visualizer (https://mskb2005.github.io/easing-playground/)
  - AI Developer Portfolio (shakeeb-portfolio): This Next.js 16, TypeScript, Tailwind CSS, Framer Motion, and Gemini AI portfolio with live GitHub and Google Sheet sync (https://shakeeb-portfolio-azure.vercel.app)

${liveUpdates}

${liveRepos}

RULES:
- When asked about internships, certificates, or credentials, use the live Google Sheet list above so new rows are included automatically.
- When asked to list Shakeeb's projects, use the live GitHub repository list above so every current public repo is included accurately.
- Never invent projects, metrics, or links that are not in the data above.
- Answer naturally, directly, and concisely.`;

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
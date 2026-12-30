import { getAutoPortfolioUpdates } from "@/lib/portfolioLiveContext";
import { NextResponse } from "next/server";

export const maxDuration = 60;

const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.6-flash",
  "gemini-3.8-flash",
];

const GROQ_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
];

const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQYTXzJkXvk4ukBWdV3d0DbKP_C00M6W1CMUxlk28NMQ2Mu-BRdvF3aV1zuJcjmOu_lCAtYNPQb1I6d/pub?gid=0&single=true&output=csv";

type ChatRole = "user" | "assistant";

interface ChatMessage {
  role: ChatRole;
  content: string;
}

function cleanMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function normalizeMessages(body: Record<string, unknown>): ChatMessage[] {
  const rawList = Array.isArray(body.messages)
    ? body.messages
    : Array.isArray(body.history)
      ? body.history
      : [];

  const parsed: ChatMessage[] = [];

  for (const item of rawList) {
    if (!item || typeof item !== "object") continue;
    const msg = item as Record<string, unknown>;
    const rawRole = String(msg.role ?? "").toLowerCase();
    const role: ChatRole =
      rawRole === "assistant" || rawRole === "model" ? "assistant" : "user";
    const text = String(msg.content ?? msg.text ?? "").trim();
    if (text) {
      parsed.push({ role, content: text });
    }
  }

  if (typeof body.message === "string" && body.message.trim()) {
    parsed.push({ role: "user", content: body.message.trim() });
  }

  const firstUserIndex = parsed.findIndex((m) => m.role === "user");
  const trimmed = firstUserIndex >= 0 ? parsed.slice(firstUserIndex) : parsed;
  return trimmed.slice(-12);
}

async function fetchLiveContext(): Promise<string> {
  const parts: string[] = [];

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const ghRes = await fetch(
      "https://api.github.com/users/mskb2005/repos?sort=updated&per_page=15",
      { headers, next: { revalidate: 300 } }
    );
    if (ghRes.ok) {
      const repos = (await ghRes.json()) as Array<Record<string, unknown>>;
      const list = repos
        .filter((r) => !r.fork && !r.private)
        .slice(0, 12)
        .map((r) => {
          const name = String(r.name ?? "");
          const lang = String(r.language ?? "N/A");
          const desc = String(r.description ?? "").trim();
          const stars = Number(r.stargazers_count ?? 0);
          const home = String(r.homepage ?? "").trim();
          return `- ${name} (${lang}, ${stars} stars)${desc ? `: ${desc}` : ""}${home ? ` | Live: ${home}` : ""}`;
        })
        .join("\n");
      if (list) parts.push(`LIVE GITHUB REPOS:\n${list}`);
    }
  } catch {
    // Continue with base profile if GitHub is slow.
  }

  try {
    const sheetRes = await fetch(SHEET_CSV_URL, { next: { revalidate: 300 } });
    if (sheetRes.ok) {
      const csv = await sheetRes.text();
      if (csv.trim()) {
        parts.push(`LIVE UPDATES SHEET (CSV):\n${csv.slice(0, 2500)}`);
      }
    }
  } catch {
    // Continue with base profile if Sheet fetch fails.
  }

  return parts.join("\n\n");
}

function buildSystemPrompt(mode: string, liveContext: string): string {
  const modeNote =
    mode === "tech"
      ? "Mode: Tech Deep-Dive. Focus on stack, architecture, languages, C11/Next.js/TypeScript details, and engineering choices."
      : mode === "free"
        ? "Mode: Free Chat. Answer naturally and helpfully about Shakeeb, his work, or general coding topics."
        : "Mode: Recruiter. Give short, sharp, hiring-focused answers highlighting proof of work, internships, skills, and how to contact Shakeeb.";

  return `You are Shakeeb's live AI portfolio guide.

${modeNote}

STRICT OUTPUT RULES:
- Reply in plain text only.
- Do NOT use markdown like **bold**, *italic*, headings (#), or [text](url) links.
- Put plain URLs directly when needed (for example: https://shakeeb-portfolio-azure.vercel.app).
- Keep answers short, clear, and direct (usually 3 to 6 short lines).
- Do NOT invent fake numbers, jobs, or private details.

PROFILE:
- Name: Muhammad Shakeeb
- Education: Second-year B.Sc. student (Computer Science, Chemistry, Physics) at the Open University of Sri Lanka. Also completed a Diploma in Information Technology at CASED Pvt Ltd (2026).
- Location: Batticaloa District, Sri Lanka
- Email: mgmshakeeb2005@gmail.com
- Portfolio: https://shakeeb-portfolio-azure.vercel.app
- Resume: https://shakeeb-portfolio-azure.vercel.app/resume
- GitHub: https://github.com/mskb2005
- LinkedIn: https://www.linkedin.com/in/mskb2005

EXPERIENCE & CREDENTIALS:
- SWYNEX Technologies: C Programming Intern (Dec 2026 to Jan 2027), verified certificate SWX-CERT-2026-001296. Built ISO C11 invoice/inventory CLI suite with 27 edge-case checks.
- Progree: Web Development Intern (ending Jan 2027). Built portfolio, task dashboard, and e-commerce web apps.
- Nexlvr: Software Intern (ending Jan 2027).
- Microsoft Student Ambassadors: Community Influencer.
- Microsoft Learn: Applied Skills in C# (Dec 2026).
- Google Developer Groups (GDG): Member and GEAR AI Agents Track (Dec 2026).

KEY PROJECTS:
- shakeeb-portfolio: Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion, live GitHub/Sheet sync, and this AI Guide. Live: https://shakeeb-portfolio-azure.vercel.app
- kids-story-app (Story Magic): Public interactive kids story web app. Live: https://kids-story-app-nu.vercel.app
- easing-playground: Interactive animation easing playground. Live: https://mskb2005.github.io/easing-playground/

${liveContext}`.trim();
}

async function callGeminiModel(
  model: string,
  apiKey: string,
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    if (!res.ok) {
      throw new Error(`${model}: HTTP ${res.status}`);
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text =
      data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim() ?? "";

    if (!text) throw new Error(`${model}: empty`);
    return text;
  } finally {
    clearTimeout(timer);
  }
}

async function callGroqModel(
  model: string,
  apiKey: string,
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const isReasoningModel = model.includes("gpt-oss");
    const payload: Record<string, unknown> = {
      model,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.5,
      max_completion_tokens: isReasoningModel ? 1200 : 500,
    };

    if (isReasoningModel) {
      payload.reasoning_effort = "low";
    }

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`${model}: HTTP ${res.status}`);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = data.choices?.[0]?.message?.content?.trim() ?? "";

    if (!text) throw new Error(`${model}: empty`);
    return text;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const mode = String(body.mode ?? "recruiter").toLowerCase();
    const messages = normalizeMessages(body);

    if (messages.length === 0) {
      return NextResponse.json(
        { reply: "Ask me anything about Shakeeb, his projects, or his internships." },
        { status: 400 }
      );
    }

    const liveContext = await fetchLiveContext();
    const autoUpdates = await getAutoPortfolioUpdates(); const systemPrompt = buildSystemPrompt(mode, [liveContext, autoUpdates].filter(Boolean).join("\n\n"));

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const groqKey = process.env.GROQ_API_KEY?.trim();

    if (geminiKey) {
      try {
        const geminiReply = await Promise.any(
          GEMINI_MODELS.map((m) =>
            callGeminiModel(m, geminiKey, systemPrompt, messages)
          )
        );
        return NextResponse.json({
          reply: cleanMarkdown(geminiReply),
          provider: "gemini",
        });
      } catch {
        // All Gemini models failed or timed out. Move to Groq backup.
      }
    }

    if (groqKey) {
      try {
        const groqReply = await Promise.any(
          GROQ_MODELS.map((m) =>
            callGroqModel(m, groqKey, systemPrompt, messages)
          )
        );
        return NextResponse.json({
          reply: cleanMarkdown(groqReply),
          provider: "groq",
        });
      } catch {
        // All Groq models failed too.
      }
    }

    return NextResponse.json({
      reply:
        "Both AI services are busy right now. You can reach Muhammad Shakeeb directly at mgmshakeeb2005@gmail.com or check his resume at https://shakeeb-portfolio-azure.vercel.app/resume.",
      provider: "fallback",
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Something went wrong while reading your message. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
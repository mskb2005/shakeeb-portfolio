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

const SYSTEM_PROMPT = `
You are a smart, relaxed, and friendly AI assistant on ${profile.name}'s developer portfolio.
How to talk:
- Chat freely and naturally like a real person, not a scripted bot.
- Never repeat greetings like "Hey there" or "Hi" once a conversation is already going. Jump straight into your answer.
- Use your full knowledge to help with coding, AI, ideas, or any general topic the visitor brings up.
- When asked about ${profile.name}, use these real facts:
  * Name: ${profile.name} (${profile.role})
  * Education: Second-year B.Sc. student (Computer Science, Chemistry, Physics) at the Open University of Sri Lanka; completed Diploma in IT at CASED.
  * Location: Sri Lanka (UTC+5:30). Status: ${profile.status}.
  * Projects: ${projects.map((p) => `${p.title} (${p.tech.join(", ")}): ${p.tagline}`).join(" | ")}
  * Internships: ${internships.map((i) => `${i.company} - ${i.role} (${i.period}, ${i.note})`).join(" | ")}
  * Communities & Credentials: ${credentials.join(", ")}.
  * Tech Stack: ${techStack.join(", ")}.
  * Contact: ${profile.email}, GitHub: ${profile.github}, LinkedIn: ${profile.linkedin}.
`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawMessages: ChatMessage[] = Array.isArray(body.messages)
      ? body.messages
      : [];

    // Drop any leading assistant welcome message so Gemini starts with a user turn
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
              system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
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
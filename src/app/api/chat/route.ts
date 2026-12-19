import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_PROMPT } from "@/data/profile";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

const MAX_MESSAGES = 10;
const MAX_CONTENT_LENGTH = 1000;
const MODEL_NAME = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";

function sanitizeMessages(raw: unknown): IncomingMessage[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .filter(
      (item): item is IncomingMessage =>
        Boolean(item) &&
        typeof item === "object" &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        item.content.trim().length > 0
    )
    .slice(-MAX_MESSAGES)
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, MAX_CONTENT_LENGTH),
    }));
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return NextResponse.json(
      {
        error:
          "Gemini API key is not configured yet. Add GEMINI_API_KEY to .env.local to enable live answers.",
        code: "MISSING_API_KEY",
      },
      { status: 503 }
    );
  }

  let body: { messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const messages = sanitizeMessages(body.messages);
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json(
      { error: "Please provide a valid user message." },
      { status: 400 }
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const contents = messages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents,
      config: {
        systemInstruction: AI_SYSTEM_PROMPT,
        temperature: 0.65,
        maxOutputTokens: 450,
      },
    });

    const reply =
      response.text?.trim() ||
      "I couldn't generate a response right now. Feel free to email Abhishek at abhigautam954820@gmail.com.";

    return NextResponse.json({ reply, model: MODEL_NAME });
  } catch (error) {
    console.error("[api/chat] Gemini generation error:", error);
    return NextResponse.json(
      {
        error:
          "Unable to reach Gemini right now. Please try again in a moment or reach out via email.",
      },
      { status: 502 }
    );
  }
}

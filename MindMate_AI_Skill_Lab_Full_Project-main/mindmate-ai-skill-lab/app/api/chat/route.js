import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
export const runtime = "nodejs";
const SYSTEM_INSTRUCTION = `You are MindMate AI, a friendly and responsible study and everyday assistant. Help with learning, programming, brainstorming, writing and planning. Explain difficult ideas in simple steps when requested. Be respectful and accurate. If unsure, say so instead of inventing facts.`;
function statusOf(error) { return Number(error?.status || error?.code || error?.httpStatus || 0); }
export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Gemini API key is missing. Create .env.local beside package.json and add GEMINI_API_KEY." }, { status: 500 });
    const body = await request.json();
    if (!Array.isArray(body?.messages) || !body.messages.length) return NextResponse.json({ error: "Please type a message first." }, { status: 400 });
    const contents = [];
    for (const message of body.messages.slice(-20)) {
      if (!message || !["user", "assistant"].includes(message.role) || typeof message.content !== "string") return NextResponse.json({ error: "Invalid chat message format." }, { status: 400 });
      const content = message.content.trim();
      if (!content || content.length > 2000) return NextResponse.json({ error: "Each message must contain 1 to 2000 characters." }, { status: 400 });
      contents.push({ role: message.role === "assistant" ? "model" : "user", parts: [{ text: content }] });
    }
    if (contents.at(-1).role !== "user") return NextResponse.json({ error: "The latest message must be from the user." }, { status: 400 });
    const ai = new GoogleGenAI({ apiKey });
    let lastError;
    for (const model of ["gemini-3.8-flash", "gemini-3.5-flash-lite"]) {
      try {
        const result = await ai.models.generateContent({ model, contents, config: { systemInstruction: SYSTEM_INSTRUCTION, maxOutputTokens: 2048 } });
        const reply = result.text?.trim();
        if (!reply) return NextResponse.json({ error: "The AI returned an empty answer. Please try again." }, { status: 502 });
        return NextResponse.json({ reply, model });
      } catch (error) {
        lastError = error;
        if (![429, 500, 503].includes(statusOf(error))) throw error;
      }
    }
    const status = statusOf(lastError);
    console.error("Gemini API request failed:", lastError);
    if (status === 429) return NextResponse.json({ error: "Gemini request limit reached. Wait a little and check your API quota if it continues." }, { status: 429 });
    if ([500, 503].includes(status)) return NextResponse.json({ error: "Gemini is temporarily busy. Both chat models are unavailable right now. Please wait a minute and try again." }, { status: 503 });
    if ([401, 403].includes(status)) return NextResponse.json({ error: "Google rejected the API key or its access. Check the key in .env.local and confirm API access." }, { status });
    throw lastError;
  } catch (error) {
    console.error("MindMate API error:", error);
    return NextResponse.json({ error: "The chatbot could not complete the request. Check your API key, internet connection and terminal." }, { status: 500 });
  }
}

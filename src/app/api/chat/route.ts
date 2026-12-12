import { NextResponse } from "next/server";
import { chatWithResikAI, type ChatMessageInput } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];

    const messages: ChatMessageInput[] = rawMessages
      .filter(
        (m: unknown): m is ChatMessageInput =>
          typeof m === "object" &&
          m !== null &&
          ((m as ChatMessageInput).role === "user" ||
            (m as ChatMessageInput).role === "assistant") &&
          typeof (m as ChatMessageInput).content === "string" &&
          (m as ChatMessageInput).content.trim().length > 0
      )
      .map((m: ChatMessageInput) => ({
        role: m.role,
        content: m.content.trim().slice(0, 1500),
      }));

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    const result = await chatWithResikAI(messages);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses pesan chatbot." },
      { status: 500 }
    );
  }
}

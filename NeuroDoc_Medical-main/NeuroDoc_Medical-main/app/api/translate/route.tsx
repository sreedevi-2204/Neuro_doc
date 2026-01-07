import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { text, targetLang } = await req.json();

    if (!text || !targetLang) {
      return NextResponse.json(
        { error: "Text and target language are required" },
        { status: 400 }
      );
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPEN_ROUTER_API_MULTILINGUAL}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-lite-preview-09-2025",
        messages: [
          {
            role: "system",
            content: "You are a translation assistant that translates text accurately between multiple Indian languages and English.",
          },
          {
            role: "user",
            content: `Translate the following text to ${targetLang}: "${text}"`,
          },
        ],
      }),
    });

    const data = await response.json();
    const translation = data.choices?.[0]?.message?.content ?? "Translation failed";

    return NextResponse.json({ translation });
  } catch (error) {
    console.error("Translation API error:", error);
    return NextResponse.json({ error: "Translation failed" }, { status: 500 });
  }
}

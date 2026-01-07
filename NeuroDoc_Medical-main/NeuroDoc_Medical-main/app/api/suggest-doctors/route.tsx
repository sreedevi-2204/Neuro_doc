import { openai } from "@/app/config/OpenAiModel";
import { AIDoctorAgents } from "@/app/shared/list";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { notes } = await req.json();

    if (!notes || notes.trim().length < 3) {
      return NextResponse.json(
        { message: "Please provide more detailed symptoms." },
        { status: 400 }
      );
    }

    // Strong system prompt with voiceId included
    const completion = await openai.chat.completions.create({
      model: "mistralai/mistral-7b-instruct:free",
      temperature: 0,
      messages: [
        {
          role: "system",
          content:
            "You are an AI medical assistant. You must ONLY choose doctors from the provided list below. " +
            "Return STRICTLY a JSON array of doctor objects. Use ONLY these fields: id, specialist, description, image, agentPrompt, voiceId. " +
            "Do NOT include extra text, explanations, markdown, or comments. ALWAYS return a valid JSON array. " +
            JSON.stringify(AIDoctorAgents),
        },
        {
          role: "user",
          content: `Patient symptoms: "${notes}". Select the most appropriate doctors from the list. Return ONLY the JSON array.`,
        },
      ],
    });

    const raw = completion.choices?.[0]?.message?.content ?? "[]";

    // Clean AI response
    const cleaned = raw
      .trim()
      .replace(/^```json/i, "")
      .replace(/```$/i, "")
      .replace(/^```/i, "");

    let parsedDoctors;

    try {
      parsedDoctors = JSON.parse(cleaned);

      // Ensure each doctor has both agentPrompt & voiceId
      parsedDoctors = parsedDoctors.map((doc: any) => {
        return {
          ...doc,
          agentPrompt: doc.agentPrompt || "Default agent prompt",
          voiceId: doc.voiceId || "Rehaan", // fallback default voiceId
        };
      });

      if (!Array.isArray(parsedDoctors) || parsedDoctors.length === 0) {
        throw new Error("AI returned empty or invalid array");
      }
    } catch (err) {
      console.warn(
        "⚠️ AI returned invalid JSON or missing fields. Falling back to default doctors."
      );
      parsedDoctors = AIDoctorAgents.slice(0, 2).map((doc) => ({
        ...doc,
        agentPrompt: doc.agentPrompt || "Default agent prompt",
        voiceId: doc.voiceId || "Rehaan",
      }));
    }

    return NextResponse.json(parsedDoctors, { status: 200 });
  } catch (e: any) {
    console.error("Backend Error:", e);
    return NextResponse.json(
      {
        error: true,
        message: e?.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

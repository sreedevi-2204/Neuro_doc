import { db } from "@/app/config/db";
import { openai } from "@/app/config/OpenAiModel";
import { SessionChatTable } from "@/app/config/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

/* ------------------------------ PROMPTS ------------------------------ */

const REPORT_GEN_PROMPT = `
You are an AI Medical Voice Agent that just finished a voice conversation with a user.
Based on the doctor's AI agent info and the conversation, generate a structured medical report.

Return ONLY valid JSON in this format:

{
  "sessionId": "string",
  "agent": "string",
  "user": "string",
  "timestamp": "ISO Date string",
  "chiefComplaint": "string",
  "summary": "string",
  "symptoms": ["symptom1", "symptom2"],
  "duration": "string",
  "severity": "string",
  "medicationsMentioned": ["med1", "med2"],
  "recommendations": ["rec1", "rec2"],
  "dietPlan": "Breakfast: ..., Lunch: ..., Dinner: ..., Hydration: ..."
}
`;


const DIET_PLAN_PROMPT = `
You are a certified Indian nutritionist AI.

Given the following medical report, generate a short daily diet plan suitable for Indian climatic conditions (typically warm to hot, and often humid).

Follow these rules:
- Use **Indian foods** (dal, roti, rice, vegetables, curd, seasonal fruits, etc.)
- Focus on **balanced, easily digestible meals**
- Suggest **hydration tips** (like coconut water, buttermilk, or lime water)
- Keep the plan **concise, medically sound, and region-neutral across India**
- Avoid unrealistic or non-Indian foods
- Reflect the patient's health concerns if mentioned (e.g., diabetes → less sugar, acidity → light meals, etc.)

Return ONLY valid JSON in this format:

{
  "dietPlan": "Breakfast: ..., Lunch: ..., Dinner: ..., Hydration: ..."
}
`

/* ----------------------------- MAIN HANDLER ----------------------------- */

export async function POST(req: NextRequest) {
  const { sessionId, sessionDetail, messages } = await req.json();

  try {
    console.log("🧠 Starting report generation for session:", sessionId);

    // STEP 1: Check if report already exists
    const existingSession = await db
      .select({ report: SessionChatTable.report })
      .from(SessionChatTable)
      .where(eq(SessionChatTable.sessionId, sessionId));

    if (existingSession.length > 0 && existingSession[0].report !== null) {
      console.log("✅ Report already exists — skipping regeneration.");
      return NextResponse.json(existingSession[0].report);
    }

    // STEP 2: Build context for LLM
    const userContext =
      "Doctor Agent Info: " +
      JSON.stringify(sessionDetail) +
      ", Conversation: " +
      JSON.stringify(messages);

    console.log("➡️ Generating structured medical report...");

    const reportCompletion = await openai.chat.completions.create({
      model: "mistralai/mistral-7b-instruct:free",
      messages: [
        { role: "system", content: REPORT_GEN_PROMPT },
        { role: "user", content: userContext },
      ],
      response_format: { type: "json_object" },
    });

    let rawReport = reportCompletion.choices?.[0]?.message?.content;
    if (!rawReport) throw new Error("AI returned empty report response.");

    let reportJSON: any;
    try {
      reportJSON = JSON.parse(rawReport);
    } catch {
      console.warn("⚠️ Report JSON parse failed. Attempting cleanup.");
      const cleaned = rawReport.replace(/^[^{]*{/, "{").replace(/}[^}]*$/, "}").trim();
      reportJSON = JSON.parse(cleaned || "{}");
    }

    reportJSON.sessionId = reportJSON.sessionId || sessionId;
    reportJSON.timestamp = reportJSON.timestamp || new Date().toISOString();

    // STEP 3: Generate diet plan
    console.log("➡️ Generating diet plan based on report...");
    const dietCompletion = await openai.chat.completions.create({
      model: "openai/gpt-3.5-turbo-0613",
      messages: [
        { role: "system", content: DIET_PLAN_PROMPT },
        { role: "user", content: JSON.stringify(reportJSON) },
      ],
      response_format: { type: "json_object" },
    });

    const dietRaw = dietCompletion.choices?.[0]?.message?.content;
    console.log("🥗 Raw diet response:", dietRaw);

    let dietJSON: any;
    try {
      dietJSON = JSON.parse(dietRaw || "{}");
    } catch {
      console.warn("⚠️ Diet plan JSON parse failed. Using fallback text.");
      dietJSON = { dietPlan: dietRaw || "Not specified" };
    }

    reportJSON.dietPlan = dietJSON.dietPlan || "Not specified";
    if (!reportJSON.dietPlan) {
  reportJSON.dietPlan = dietJSON?.dietPlan || "Not specified";
    }
    console.log("🧾 Final report before save:", reportJSON);

    // STEP 4: Save to DB
    const result = await db
      .update(SessionChatTable)
      .set({ report: JSON.stringify(reportJSON) })
      .where(eq(SessionChatTable.sessionId, sessionId))
      .returning({ updatedId: SessionChatTable.sessionId });

    if (result.length === 0)
      throw new Error(`Database update failed — session ${sessionId} not found.`);

    console.log("✅ Report + Diet Plan saved successfully.");

    return NextResponse.json(reportJSON);
  } catch (e: any) {
    console.error("❌ Report generation failed:", e);
    return NextResponse.json(
      { error: e.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

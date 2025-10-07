import { NextResponse } from "next/server";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

function mockPrediction(fixture) {
  return {
    fixture_id: fixture.id,
    model: "mock-v1",
    recommended_pick: {
      market: "Team to Win",
      option: "Home Win",
      confidence: 0.68,
      reason: "Chelsea are stronger at home based on recent form.",
    },
    top_three: [
      { option: "Home Win", safety_score: 80 },
      { option: "Under 2.5 Goals", safety_score: 70 },
      { option: "Double Chance Home/Draw", safety_score: 65 },
    ],
    explain_short: "Home win is statistically safest.",
  };
}

export async function POST(req) {
  const { fixture } = await req.json();

  if (!fixture) {
    return NextResponse.json({ error: "Missing fixture" }, { status: 400 });
  }

  // If no key, just return mock
  if (!OPENROUTER_API_KEY) {
    return NextResponse.json({
      success: true,
      used_mock: true,
      prediction: mockPrediction(fixture),
    });
  }

  try {
    const body = {
      model: "deepseek/deepseek-chat-v3.1:free",
      messages: [
        {
          role: "system",
          content:
            "You are a football predictions engine. Return structured JSON with top 3 safest bets and 1 recommended pick with reason.",
        },
        {
          role: "user",
          content: JSON.stringify({
            fixture,
            instruction:
              "Return JSON object with safest betting options and recommended pick.",
          }),
        },
      ],
    };

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content ?? "";
    let parsed;
    try {
      parsed = JSON.parse(text.replace(/^```json|```$/g, "").trim());
    } catch {
      parsed = mockPrediction(fixture);
    }

    return NextResponse.json({
      success: true,
      used_mock: false,
      prediction: parsed,
    });
  } catch (err) {
    console.error("Prediction failed", err);
    toast.error("Prediction failed - mock data used");
    return NextResponse.json(
      { success: true, used_mock: true, prediction: mockPrediction(fixture) },
      { status: 200 }
    );
  }
}

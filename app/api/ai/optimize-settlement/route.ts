import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { balances } = await request.json();

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Given these user balances (positive means owed, negative means owes):
${JSON.stringify(balances)}

Calculate the minimum number of transactions needed to settle all debts.
Return a JSON array of transactions in this format:
[
  {
    "from": "userId",
    "to": "userId",
    "amount": number,
    "reason": "brief explanation"
  }
]

Optimize to minimize the number of transactions. Only return valid JSON.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    let text = response.text();

    // Extract JSON from markdown code blocks if present
    if (text.includes("```json")) {
      text = text.split("```json")[1].split("```")[0].trim();
    } else if (text.includes("```")) {
      text = text.split("```")[1].split("```")[0].trim();
    }

    const transactions = JSON.parse(text);

    return NextResponse.json({ transactions });
  } catch (error) {
    console.error("Settlement optimization error:", error);
    return NextResponse.json(
      { error: "Failed to optimize settlement" },
      { status: 500 }
    );
  }
}

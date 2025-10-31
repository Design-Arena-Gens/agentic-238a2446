import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { expenses, type } = await request.json();

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    let prompt = "";

    switch (type) {
      case "spending_pattern":
        prompt = `Analyze these expenses and identify spending patterns:
${JSON.stringify(expenses)}

Provide insights about:
1. Main spending categories
2. Unusual patterns or outliers
3. Trends over time

Be concise and actionable.`;
        break;

      case "saving_tip":
        prompt = `Based on these expenses, provide 3 practical saving tips:
${JSON.stringify(expenses)}

Focus on realistic, specific advice.`;
        break;

      case "monthly_summary":
        prompt = `Create a monthly summary for these expenses:
${JSON.stringify(expenses)}

Include:
1. Total spending
2. Top categories
3. Comparison insights
4. Recommendations

Format in clear sections.`;
        break;

      default:
        prompt = `Analyze these expenses and provide helpful insights:
${JSON.stringify(expenses)}`;
    }

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return NextResponse.json({ insight: text });
  } catch (error) {
    console.error("Insights generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate insights" },
      { status: 500 }
    );
  }
}

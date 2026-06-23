import Groq from 'groq-sdk';

export const analyzeInvestment = async (companyName, researchData) => {
  try {
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY.includes('your_')) {
      throw new Error("Invalid or missing Groq API Key");
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    console.log(`[Groq] Analyzing investment data for ${companyName}...`);

    const prompt = `
You are a Senior Investment Analyst AI. 
Analyze the provided research data for the company "${companyName}".

Evaluate:
- Revenue growth & Profitability
- Debt & Valuation (PE Ratio, ROE, Market Cap)
- Competitive advantage & Industry outlook
- Recent news sentiment & Risk factors

Recommendation Rules:
Return "INVEST" ONLY when positive factors clearly outweigh risks. Otherwise return "PASS".

You MUST output ONLY a valid JSON object adhering EXACTLY to the following schema. Do NOT output markdown formatting (e.g. \`\`\`json) or any conversational text.

{
  "company": "String (the company name)",
  "exchange": "String (e.g. NASDAQ: AAPL, or N/A)",
  "industry": "String (the industry)",
  "summary": "String (a brief overview)",
  "decision": "String (must be exactly 'INVEST' or 'PASS')",
  "confidence": Number (0 to 100),
  "riskScore": Number (0 to 100, where 100 is highest risk),
  "financials": {
    "revenue": "String",
    "profit": "String",
    "debt": "String",
    "marketCap": "String",
    "peRatio": "String",
    "roe": "String",
    "revenueGrowth": "String"
  },
  "strengths": ["String array of 3-5 strengths"],
  "risks": ["String array of 3-5 risks"],
  "growthDrivers": ["String array of 2-4 growth drivers"],
  "decisionFactors": ["String array of 2-4 key reasons for your INVEST/PASS decision"],
  "news": [
    {
      "title": "String",
      "url": "String",
      "source": "String",
      "date": "String"
    }
  ],
  "investmentThesis": "String (detailed reasoning for the decision)"
}

DATA CONTEXT:
${researchData.answer}

Sources to extract news URLs from if mentioned:
${researchData.sources.join('\\n')}

OUTPUT JSON ONLY:
`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.1,
      max_tokens: 4096,
      top_p: 1,
      response_format: { type: "json_object" } // Enforce JSON output
    });

    const responseContent = chatCompletion.choices[0]?.message?.content;
    
    if (!responseContent) {
      throw new Error("Groq returned an empty response.");
    }

    const parsedJson = JSON.parse(responseContent);
    
    // Attach sources from Tavily
    parsedJson.sources = researchData.sources.slice(0, 10);
    
    return parsedJson;

  } catch (error) {
    console.error("[Groq Service] Error:", error);
    throw new Error(`Groq Analysis Failed: ${error.message}`);
  }
};

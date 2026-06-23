import { tavily } from '@tavily/core';

export const fetchCompanyData = async (companyName) => {
  try {
    if (!process.env.TAVILY_API_KEY || process.env.TAVILY_API_KEY.includes('your_')) {
      throw new Error("Invalid or missing Tavily API Key");
    }

    const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
    
    console.log(`[Tavily] Initiating comprehensive research for: ${companyName}...`);
    
    // We do one large comprehensive query to save time and API credits.
    const query = `Comprehensive financial analysis of ${companyName}: ticker symbol, exchange, industry, business model, competitors, recent news, risks, revenue, profit, debt, market cap, P/E ratio, ROE.`;
    
    const response = await tvly.search(query, {
      searchDepth: "advanced",
      includeAnswer: true,
      maxResults: 10
    });
    
    return {
      answer: response.answer,
      sources: response.results.map(r => r.url)
    };
  } catch (error) {
    console.error("[Tavily Service] Error:", error);
    throw new Error(`Tavily Search Failed: ${error.message}`);
  }
};

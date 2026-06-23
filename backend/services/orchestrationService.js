import { fetchCompanyData } from './tavilyService.js';
import { analyzeInvestment } from './groqService.js';
import Research from '../models/Research.js';

export const runResearchWorkflow = async (companyName) => {
  try {
    console.log(`\n--- Starting AI Research Pipeline for: ${companyName} ---`);
    
    // 1. Tavily Research & Financial Data Collection
    console.log(`[Step 1] Fetching comprehensive data via Tavily...`);
    const researchData = await fetchCompanyData(companyName);
    
    // 2. Groq Analysis & Decision Engine
    console.log(`[Step 2] Sending data to Groq (llama-3.3-70b-versatile) for analysis...`);
    const decisionResult = await analyzeInvestment(companyName, researchData);
    
    // 3. Save to MongoDB
    console.log(`[Step 3] Saving structured JSON analysis to Database...`);
    const newResearch = new Research(decisionResult);
    const savedResearch = await newResearch.save();
    
    console.log(`--- Pipeline completed. Decision: ${savedResearch.decision} ---\n`);
    return savedResearch;
    
  } catch (error) {
    console.error(`[Pipeline Error] runResearchWorkflow failed for ${companyName}:`, error);
    throw error;
  }
};

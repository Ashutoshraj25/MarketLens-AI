# AI Investment Research Agent

A full-stack, AI-powered application that researches a given company, analyzes its financials, identifies risks, and provides a final "INVEST" or "PASS" recommendation. Built with React, Node.js, Express, MongoDB, and LangChain (Groq + Tavily).

## Architecture Diagram
```text
[Frontend: React/Vite] <---> [Backend: Node/Express] <---> [Database: MongoDB]
                                      |
                           [LangChain Orchestration]
                                      |
     -------------------------------------------------------------------
     |                        |                    |                   |
[Research Agent]    [Financial Agent]      [Risk Agent]      [Decision Agent]
(Tavily Search)     (Tavily Search)       (Tavily Search)    (Gemini 2.5 Flash)
```

## Features
- **Deep Research**: Aggregates company overview, industry context, and business models.
- **Financial Analysis**: Extracts and structures key financial metrics.
- **Risk Assessment**: Evaluates risks, threats, and recent news sentiment.
- **AI Recommendation**: Uses a strict risk-reward framework to output an INVEST or PASS decision with confidence scoring.
- **Modern UI**: Professional light theme styled after Bloomberg/Morningstar.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas URI)
- Tavily API Key
- Groq API Key

### 1. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory based on `.env.template`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-investment-agent
TAVILY_API_KEY=your_tavily_api_key_here
GROQ_API_KEY=your_groq_api_key_here
```
Run the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
```
Run the frontend development server:
```bash
npm run dev
```

### 3. Usage
- Open `http://localhost:5173` in your browser.
- Enter a company name (e.g., "Apple", "Tesla") and click Analyze.
- View the comprehensive AI-generated investment dashboard.

## Tradeoffs
- **Search vs Direct API**: Used Tavily Search for financial data instead of a specialized financial API (like AlphaVantage) to keep dependencies low and demonstrate LLM parsing capabilities. For a true production system, direct financial APIs would be more accurate.
- **Sequential Agents**: Agents run sequentially for simplicity. Running the research, financial, and risk agents in parallel using `Promise.all` would improve performance.
- **Vanilla CSS**: Used plain CSS instead of Tailwind to adhere strictly to the project rules requesting Vanilla CSS for maximum flexibility.

## Future Improvements
- Implement parallel execution of LangChain agents.
- Add user authentication to track history per user.
- Integrate specialized financial APIs (e.g., Yahoo Finance, FMP) for live stock charts.
- Export report functionality (PDF generation).

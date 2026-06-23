import mongoose from 'mongoose';

const researchSchema = mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
    },
    exchange: {
      type: String,
      default: 'N/A'
    },
    industry: {
      type: String,
    },
    summary: {
      type: String,
    },
    decision: {
      type: String,
      required: true,
      enum: ['INVEST', 'PASS'],
    },
    confidence: {
      type: Number,
      min: 0,
      max: 100,
    },
    riskScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    financials: {
      revenue: String,
      profit: String,
      debt: String,
      marketCap: String,
      peRatio: String,
      roe: String,
      revenueGrowth: String,
    },
    strengths: [String],
    risks: [String],
    growthDrivers: [String],
    decisionFactors: [String],
    news: [
      {
        title: String,
        url: String,
        source: String,
        date: String,
      },
    ],
    sources: [String],
    investmentThesis: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Research = mongoose.model('Research', researchSchema);

export default Research;

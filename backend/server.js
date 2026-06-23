import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import researchRoutes from './routes/researchRoutes.js';

dotenv.config();

// Enforce environment variables
const requiredEnvVars = ['MONGODB_URI', 'TAVILY_API_KEY', 'GROQ_API_KEY'];
const missingVars = requiredEnvVars.filter(envVar => !process.env[envVar] || process.env[envVar].includes('your_'));

if (missingVars.length > 0) {
  console.error(`\n[CRITICAL ERROR] Missing or invalid environment variables: ${missingVars.join(', ')}`);
  console.error('Please update your backend/.env file with valid credentials before starting the server.\n');
  process.exit(1);
}

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/research', researchRoutes);

app.get('/', (req, res) => {
  res.send('AI Investment Research Agent API is running securely...');
});

// Global Error handling middleware
app.use((err, req, res, next) => {
  console.error('[Global Error Handler]', err);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    success: false,
    message: err.message || 'An unexpected error occurred on the server.',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

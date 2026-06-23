import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[DB Connection Error]: ${error.message}`);
    console.error('Please verify your MONGODB_URI in the .env file and ensure the database is running.');
    process.exit(1);
  }
};

export default connectDB;

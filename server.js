import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';
import connectDB from './configs/db.js';
import 'dotenv/config'; // Load env vars

const app = express();
const port = 3000;

const allowedOrigins = ['http://localhost:5173'];

const startServer = async () => {
  await connectDB(); // Connect to DB

  // Middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(cors({
    origin: allowedOrigins,
    credentials: true,
  }));

  app.get('/', (req, res) => {
    res.send('API is running...');
  });

  app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
  });
};

startServer(); // Boot the app

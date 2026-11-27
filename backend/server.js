import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rootRouter from './src/routes/index.js';
import { errorHandler } from './src/middlewares/errorMiddleware.js';

// Load Environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Parsing Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Main API Base Routes
app.use('/api', rootRouter);

// Global Error Handler
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 ShopKart Multi-Vendor Backend is running on port ${PORT}`);
  console.log(`🔗 Health Check URL: http://localhost:${PORT}/api/health`);
});

export default app;

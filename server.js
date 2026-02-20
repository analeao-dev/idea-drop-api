import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import ideaRouter from './routes/ideaRoute.js';
import authRouter from './routes/authRoute.js';
import { errorHandler } from './middleware/errorHandler.js';
import connectDB from './infra/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Connect to MongoDB
connectDB();

// Middleware
const allowOrigins = ['http://localhost:3000'];
app.use(cors({ origin: allowOrigins, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/api/ideas', ideaRouter);
app.use('/api/auth', authRouter);

// 404 Fallback
app.use((req, res, next) => {
	const error = new Error(`Not Found - ${req.originalUrl}`);
	res.status(404);
	next(error);
});

// Middleware Error Handler
app.use(errorHandler);

// Running
app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});

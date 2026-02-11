import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import ideaRouter from './routes/ideaRoute.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Router
app.use('/api/ideas', ideaRouter);

// Running
app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});

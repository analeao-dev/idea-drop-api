import express from 'express';
import Idea from '../models/idea.js';
import mongoose from 'mongoose';

const router = express.Router();

// @route         GET /api/ideas
// @description   Get all ideas
// @acess         Public
router.get('/', async (req, res, next) => {
	try {
		const ideas = await Idea.find();
		res.json(ideas);
	} catch (error) {
		console.error(error);
		next(error);
	}
});

// @route         GET /api/ideas
// @description   Get idea
// @acess         Public
router.get('/:id', async (req, res, next) => {
	try {
		const { id } = req.params;
		if (!mongoose.Types.ObjectId.isValid(id)) {
			res.status(404);
			throw new Error('Idea Not Found');
		}

		const idea = await Idea.findById(req.params.id);
		if (!idea) {
			res.status(404);
			throw new Error('Idea Not Found');
		}
		res.json(idea);
	} catch (error) {
		console.error(error);
		next(error);
	}
});

// @route         POST /api/ideas
// @description   Create new idea
// @acess         Private
router.post('/', (req, res) => {
	const { title } = req.body;
	res.send(title);
});

export default router;

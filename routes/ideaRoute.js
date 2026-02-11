import express from 'express';

const router = express.Router();

// @route         GET /api/ideas
// @description   Get all ideas
// @acess         Public
router.get('/', (req, res) => {
	const ideas = [{ id: 1, tile: 'Idea 1', description: 'sadas' }];

	res.status(400);
	throw new Error('This is an error');

	res.json(ideas);
});

// @route         POST /api/ideas
// @description   Create new idea
// @acess         Private
router.post('/', (req, res) => {
	const { title } = req.body;
	res.send(title);
});

export default router;

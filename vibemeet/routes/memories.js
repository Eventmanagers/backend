var express = require('express');
var router = express.Router();
var Memory = require('../models/MemoriesModel');

router.get('/', async function(req, res, next) {
	try {
		var memories = await Memory.find().sort({ _id: -1 });
		res.json(memories);
	} catch (error) {
		next(error);
	}
});

router.post('/', async function(req, res, next) {
	try {
		var memory = await Memory.create(req.body);
		res.status(201).json(memory);
	} catch (error) {
		next(error);
	}
});

router.put('/:id', async function(req, res, next) {
	try {
		var memory = await Memory.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true
		});

		if (!memory) {
			return res.status(404).json({ message: 'Memory not found' });
		}

		res.json(memory);
	} catch (error) {
		next(error);
	}
});

router.delete('/:id', async function(req, res, next) {
	try {
		var memory = await Memory.findByIdAndDelete(req.params.id);

		if (!memory) {
			return res.status(404).json({ message: 'Memory not found' });
		}

		res.json({ message: 'Memory deleted successfully' });
	} catch (error) {
		next(error);
	}
});

module.exports = router;

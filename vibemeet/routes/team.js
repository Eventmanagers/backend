var express = require('express');
var router = express.Router();
var Team = require('../models/TeamModel');

router.get('/', async function(req, res, next) {
	try {
		var teams = await Team.find().sort({ _id: -1 });
		res.json(teams);
	} catch (error) {
		next(error);
	}
});

router.post('/', async function(req, res, next) {
	try {
		var team = await Team.create(req.body);
		res.status(201).json(team);
	} catch (error) {
		next(error);
	}
});

router.put('/:id', async function(req, res, next) {
	try {
		var team = await Team.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true
		});

		if (!team) {
			return res.status(404).json({ message: 'Team not found' });
		}

		res.json(team);
	} catch (error) {
		next(error);
	}
});

router.delete('/:id', async function(req, res, next) {
	try {
		var team = await Team.findByIdAndDelete(req.params.id);

		if (!team) {
			return res.status(404).json({ message: 'Team not found' });
		}

		res.json({ message: 'Team deleted successfully' });
	} catch (error) {
		next(error);
	}
});

module.exports = router;

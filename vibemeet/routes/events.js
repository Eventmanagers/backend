var express = require('express');
var router = express.Router();
var Event = require('../models/EventsModel');

router.get('/', async function(req, res, next) {
	try {
		var events = await Event.find().sort({ _id: -1 });
		res.json(events);
	} catch (error) {
		next(error);
	}
});

router.get('/:id', async function(req, res, next) {
	try {
		var event = await Event.findById(req.params.id);

		if (!event) {
			return res.status(404).json({ message: 'Event not found' });
		}

		res.json(event);
	} catch (error) {
		next(error);
	}
});

router.post('/', async function(req, res, next) {
	try {
		var event = await Event.create(req.body);
		res.status(201).json(event);
	} catch (error) {
		next(error);
	}
});

router.put('/:id', async function(req, res, next) {
	try {
		var event = await Event.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true
		});

		if (!event) {
			return res.status(404).json({ message: 'Event not found' });
		}

		res.json(event);
	} catch (error) {
		next(error);
	}
});

router.delete('/:id', async function(req, res, next) {
	try {
		var event = await Event.findByIdAndDelete(req.params.id);

		if (!event) {
			return res.status(404).json({ message: 'Event not found' });
		}

		res.json({ message: 'Event deleted successfully' });
	} catch (error) {
		next(error);
	}
});

module.exports = router;
var express = require('express');
var router = express.Router();
var Event = require('../models/EventsModel');

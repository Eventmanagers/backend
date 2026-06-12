var express = require('express');
var router = express.Router();
var Registration = require('../models/RegistrationModel');

router.get('/', async function(req, res, next) {
	try {
		var registrations = await Registration.find().sort({ _id: -1 });
		res.json(registrations);
	} catch (error) {
		next(error);
	}
});

router.post('/', async function(req, res, next) {
	try {
		var registration = await Registration.create(req.body);
		res.status(201).json(registration);
	} catch (error) {
		next(error);
	}
});

router.delete('/:id', async function(req, res, next) {
	try {
		var registration = await Registration.findByIdAndDelete(req.params.id);

		if (!registration) {
			return res.status(404).json({ message: 'Registration not found' });
		}

		res.json({ message: 'Registration deleted successfully' });
	} catch (error) {
		next(error);
	}
});

module.exports = router;

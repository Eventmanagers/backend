var express = require('express');
var router = express.Router();
var Contact = require('../models/ContactModel');

router.get('/', async function(req, res, next) {
	try {
		var contacts = await Contact.find().sort({ _id: -1 });
		res.json(contacts);
	} catch (error) {
		next(error);
	}
});

router.post('/', async function(req, res, next) {
	try {
		var contact = await Contact.create(req.body);
		res.status(201).json(contact);
	} catch (error) {
		next(error);
	}
});

module.exports = router;
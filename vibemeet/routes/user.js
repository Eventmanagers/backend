var express = require('express');
var router = express.Router();
var User = require('../models/UserModel');

router.get('/', async function(req, res, next) {
	try {
		var users = await User.find().sort({ _id: -1 });
		res.json(users);
	} catch (error) {
		next(error);
	}
});

router.get('/:id', async function(req, res, next) {
	try {
		var user = await User.findById(req.params.id);

		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		res.json(user);
	} catch (error) {
		next(error);
	}
});

router.post('/', async function(req, res, next) {
	try {
		var user = await User.create(req.body);
		res.status(201).json(user);
	} catch (error) {
		next(error);
	}
});

router.post('/login', async function(req, res, next) {
	try {
		var email = req.body.email;
		var password = req.body.password;

		if (!email || !password) {
			return res.status(400).json({ message: 'Email and password are required' });
		}

		var user = await User.findOne({ email: email, password: password }).select('-password');

		if (!user) {
			return res.status(401).json({ message: 'Invalid email or password' });
		}

		res.json(user);
	} catch (error) {
		next(error);
	}
});

router.put('/:id', async function(req, res, next) {
	try {
		var user = await User.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true
		});

		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		res.json(user);
	} catch (error) {
		next(error);
	}
});

router.delete('/:id', async function(req, res, next) {
	try {
		var user = await User.findByIdAndDelete(req.params.id);

		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		res.json({ message: 'User deleted successfully' });
	} catch (error) {
		next(error);
	}
});

module.exports = router;

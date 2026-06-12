var express = require('express');
var router = express.Router();
var Event = require('../models/EventsModel');
var Memory = require('../models/MemoriesModel');
var Registration = require('../models/RegistrationModel');
var Team = require('../models/TeamModel');
var User = require('../models/UserModel');

/* GET home page. */
router.get('/', async function(req, res, next) {
  try {
    var [events, memories, registrations, teams, users] = await Promise.all([
      Event.find().sort({ _id: -1 }),
      Memory.find().sort({ _id: -1 }),
      Registration.find().sort({ _id: -1 }),
      Team.find().sort({ _id: -1 }),
      User.find().sort({ _id: -1 })
    ]);

    res.render('index', {
      title: 'Vibemeet Dashboard',
      events: events,
      memories: memories,
      registrations: registrations,
      teams: teams,
      users: users
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

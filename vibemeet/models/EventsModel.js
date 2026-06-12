var mongoose = require('mongoose');
var eventSchema = new mongoose.Schema({
    title: String,
    description: String,
    mood: String,
    organizerid: String,
});

module.exports = mongoose.model('Event', eventSchema);
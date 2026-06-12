var mongoose = require('mongoose');
var RegistrationSchema = new mongoose.Schema({
    userid: String,
    eventid: String, // Optional, if the user is registering as part of a team
});
module.exports = mongoose.model('Registration', RegistrationSchema);
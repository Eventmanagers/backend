var mongoose = require('mongoose');
var teamSchema = new mongoose.Schema({
    teamname: String,
    members: [String], // Array of user IDs
    requiredSkills: [String], 
});
 module.exports = mongoose.model('Team', teamSchema);
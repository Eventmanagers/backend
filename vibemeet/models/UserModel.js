var mongoose = require('mongoose');
var userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String, // In production, this should be hashed
    roles: [String], // Array of roles for team matching
});
module.exports = mongoose.model('User', userSchema);
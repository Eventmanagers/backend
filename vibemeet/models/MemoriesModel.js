var mogoose = require('mongoose');
var memorySchema = new mogoose.Schema({
    image: String,
    caption: String,
    eventid: String,
});

module.exports = mogoose.model('Memory', memorySchema);

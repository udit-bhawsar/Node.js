const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    postUrl:String,
    caption:String,
});

const postModel = mongoose.model("posts",postSchema);

module.exports = postModel;
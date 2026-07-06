const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    sid:{
        type:String,
        required:true,
        unique:true,
    },

    stdName:{
        type:String,
        required:true,
    },

    address:{
        type:String,
        required:true,
    },

    gender:{
        type:String,
        required:true,
    },

    password:{
        type:String,
        required:true,
    },

    file:{
        type:String,
        required:true,
    },

    role:{
        type:String,
        enum:["STUDENT","ADMIN"],
        default:"STUDENT",
    },

})

const userModel = mongoose.model("user",userSchema);

module.exports = userModel;
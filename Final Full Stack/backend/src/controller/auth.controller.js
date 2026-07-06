const userModel = require('../models/model.student');
const jwt = require('jsonwebtoken');
const cookie = require('cookie-parser');
const bcrypt = require('bcryptjs');
const upLoadFile = require('../services/services.images');


async function registerUser(req,res){

    const{sid,stdName,address,gender,password,role} = req.body;
    const file = req.file;

    const isUSerAlreadyExists = await userModel.findOne({
        sid:sid,
    })

    if(isUSerAlreadyExists){
        return res.status(409).json({
            message:"Student already exists"
        });
    }

    const hash = await bcrypt.hash(password,10);

    console.log(file);

    const result = await upLoadFile(file.buffer);

    console.log(result);

    const std = await userModel.create({
        sid:sid,
        stdName:stdName,
        address:address,
        gender:gender,
        password:hash,
        file:result.url,
        role:role,
    })


    res.status(201).json({
        message:"Student created successfully",
        std
    })

}

module.exports = {registerUser};
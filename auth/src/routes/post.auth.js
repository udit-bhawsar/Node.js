const express = require('express');
const { registerUser } = require('../controller/auth.controller');
const jwt = require('jsonwebtoken');
const userModel = require('../models/model.user');
const postRoute = express.Router();


postRoute.post('/create',async (req,res)=>{

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Login fisrt"
        });
    }

    try{
       const decoded =  jwt.verify(token,process.env.JWT_SECRET);
       console.log(decoded);
       const user = await userModel.findOne({
          _id:decoded.id
       })
       console.log(user);
    }catch(err){
        return res.status(401).json({
            message:"INvalid token"
        });
    }


    res.status(200).json({
        message:"post created"
    })
});


module.exports = postRoute;
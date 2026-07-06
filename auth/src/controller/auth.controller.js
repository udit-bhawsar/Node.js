const userModel = require('../models/model.user');
const jwt = require('jsonwebtoken');

async function registerUser(req,res){


        const{username,email,password} = req.body;

        const isUserAlreadyExists = await userModel.findOne({
            email
        });

        console.log(isUserAlreadyExists);

        if(isUserAlreadyExists){
            return res.status(409).json({
                message:"Email already exists"
            })
        }

        const user = await userModel.create({
            username,email,password
        })

        const token = jwt.sign({
            id:user._id
        },process.env.JWT_SECRET);

        res.cookie("token",token);

       res.status(201).json({
            user,
            token,
         message:"USer created successfully"
       })
}


module.exports = {registerUser};


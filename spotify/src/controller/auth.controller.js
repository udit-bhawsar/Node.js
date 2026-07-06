const userModel = require('../model/user.model');
const cookie = require('cookie-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


async function registerUser(req, res) {

    const { username, email, password, role = "user" } = req.body;


    const isUserAlreadyExists = await userModel.findOne({
        $or: [{
            username
        }, {
            email
        }]
    })

    if (isUserAlreadyExists) {
        return res.status(409).json({
            message: "Username or email already exists"
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username: username,
        email: email,
        password: hash,
        role: role
    })


    const token = jwt.sign({
        id: user._id, role: user.role
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
        message: "User registered successfully",
        user,
        token
    })
}

async function loginUser(req, res) {

    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if (!user) {
        return res.status(401).json({
            message: "Invalid Credentials"
        })
    }


    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        res.status(401).json({
            message: "Invalid Credentials"
        })
    }

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        message: "logged in duccessfully",
        user: {
            username: user.username,
            email: user.email,
            password: user.password,
            role: user.role,
        }
    })
}

module.exports = { registerUser, loginUser };
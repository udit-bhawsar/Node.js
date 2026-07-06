const musicModel = require('../model/music.model');
const jwt = require('jsonwebtoken');
const uploadFile = require('../services/storage.service');


async function createMusic(req, res) {

    let decoded;

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Not Logged In"
        })
    }

    try {
        decoded = await jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);

        if (decoded.role !== "artist") {
            return res.status(403).json({
                message: "You dont have acces to create the music"
            });
        }
    } catch (err) {
        return res.json({
            message: "Invalid Session"
        });
    }

    const { title } = req.body;

    const file = req.file;

    const result = await uploadFile(file.buffer.toString("base64"));

    console.log(result)

    const music = await musicModel.create({
        url: result.url,
        title,
        artist: decoded.id,
    })

    res.status(201).json({
        message: "music created successfully",
        music: {
            id: music._id,
            url: music.url,
            title: music.title,
            artist: music.artist,

        }
    })



}

module.exports = { createMusic };
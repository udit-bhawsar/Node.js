const express = require('express');
const authController = require('../controller/auth.controller');
const musicController = require('../controller/music.controller');
const multer = require('multer');

const router = express.Router();



router.post('/register',authController.registerUser);

router.post('/login',authController.loginUser);

const upload = multer({
    storage:multer.memoryStorage()
})

router.post('/create-music',upload.single("file"),musicController.createMusic);



module.exports = router;
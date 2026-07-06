const express = require('express');
const authController = require('../controller/auth.controller');
const multer = require('multer');

const routes = express.Router();

const upload = multer({storage:multer.memoryStorage()});

routes.post('/register',upload.single("file"),authController.registerUser);

module.exports = routes;
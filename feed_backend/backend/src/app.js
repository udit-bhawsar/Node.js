const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/image.service');
const postModel = require('./models/post.model');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({storage:multer.memoryStorage()});

app.post('/create-post',upload.single("image"),async (req,res)=>{

    const result = await uploadFile(req.file.buffer);

    const post = await postModel.create({
        postUrl:result.url,
        caption:req.body.caption
    });

    res.status(201).json({
        message:"Created successsfully",
        post
    });

});


app.get('/posts',async (req,res)=>{

    const posts = await postModel.find();

    res.status(200).json({
        message:"Data fetched susccessfully",
        posts
    });

});



module.exports = app;



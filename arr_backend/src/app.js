const express = require('express');

const app = express();
app.use(express.json());

const notes=[];

app.post('/notes',(req,res)=>{
    notes.push(req.body);
    res.status(201).json({
        mesaage:"note created successfully"
    }); 
});


app.get('/notes',(req,res)=>{
    res.status(200).json({
        notes:notes
    });    
});

app.delete('/notes/:index',(req,res)=>{
    const i = req.params.index;
    delete notes[i];
    res.status(200).json({
        message:` ${i} indexed note deleted successfully`
    });
});

app.patch('/notes/:index',(req,res)=>{
    const i = req.params.index;
    const desc = req.body.description;
    
    notes[i].description = desc;
    res.status(200).json({
        message:"updated successfully"
    });
});

module.exports = app;
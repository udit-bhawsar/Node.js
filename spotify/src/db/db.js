const mongoose = require('mongoose');

async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGOOSE_URI);
        console.log("Databse connected successfully");
    }catch(err){
        console.log(err);
    }
}

module.exports = connectDb;
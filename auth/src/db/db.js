const mongoose = require('mongoose');

async function connectDb(){

    try{
       await mongoose.connect(process.env.MONGOOSE_URL);
       console.log("Database connected successfully");
    }catch(err){
        console.log("Database connection failed");
    }

}

module.exports = connectDb;
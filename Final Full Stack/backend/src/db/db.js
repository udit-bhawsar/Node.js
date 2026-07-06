const mongoose = require('mongoose');


async function connectionDb(){
    try{

        await mongoose.connect(process.env.MONGO_DB_URL);
        console.log("Database connected successfully");
    }catch(err){
        console.log(err);
    }


}


module.exports = connectionDb;
const mongoose = require('mongoose');

async function connectDB(){
    await mongoose.connect("mongodb+srv://bhawsarudit82_db_user:itkMjgBiWoFZ4cZ5@cluster0.scvne24.mongodb.net/crud_db");
    console.log("Databse Connected");
}

module.exports = connectDB;
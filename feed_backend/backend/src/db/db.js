const mongoose = require('mongoose');

async function connectDb() {
    await mongoose.connect("mongodb+srv://bhawsarudit82_db_user:itkMjgBiWoFZ4cZ5@cluster0.scvne24.mongodb.net/crud_db");
    console.log("DAtabase Connected Successfully");
} 

module.exports = connectDb;
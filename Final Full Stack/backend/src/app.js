const cookieParser = require('cookie-parser');
const express = require('express');
const modelRoutes = require('./routes/auth.routes');

const app = express();


app.use(express.json());
app.use(cookieParser());

app.use('/auth/api',modelRoutes);



module.exports = app;
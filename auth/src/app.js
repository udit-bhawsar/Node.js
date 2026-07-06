const express = require('express');
const authRoutes = require('./routes/auth.user');
const cookieParser = require('cookie-parser');
const postRoute = require('./routes/post.auth');

const app = express();


app.use(express.json());
app.use(cookieParser());


app.use("/api/auth",authRoutes);

app.use("/api/posts",postRoute);





module.exports = app;
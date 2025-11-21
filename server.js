const express = require('express');
const mongoose = require('mongoose')
const connectDB = require('./config/database')
const userRoutes = require("./routes/userRoutes")
const authRouter = require("./routes/authRoutes")
const app = express();
app.use(express.json())

app.use("/", userRoutes);
app.use("/auth/", authRouter);
// app.use("/api/v1/posts", postRoutes);

console.log("line 14")


app.listen(8002, () => {
    connectDB();
    console.log("server started")
})
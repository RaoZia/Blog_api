const express = require("express");
const app = express();

app.use(express.json());

const postRouter = require("../routes/postRoutes");
const userRouter = require("../routes/userRoutes");

app.use("/api/", postRouter);
app.use("/api/", userRouter);
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

module.exports = app;

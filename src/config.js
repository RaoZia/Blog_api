require("dotenv").config();
const mongoose = require("mongoose");

console.log("MONGO_URL:", process.env.MONGO_URL);
const conn = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URL);
    if (connection) {
      console.log("DB is connected");
      console.log();
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = conn;

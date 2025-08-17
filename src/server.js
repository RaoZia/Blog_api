const app = require("./app");
const env = require("dotenv");
const conn = require("../src/config");

env.config();
conn();
const Port = process.env.PORT || 4000;
app.listen(Port, () => {
  console.log("Server is running on the");
});

require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ DB Connected"))
  .catch((err) => console.error("❌ DB Error:", err));

const createAdmin = async () => {
  try {
    const email = "admin5@gmail.com";
    const password = process.env.password;

    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      console.log("Admin already exists");
      const token = generateToken(existingAdmin);
      console.log("🪪 Admin Token:", token);
      return process.exit(0);
    }

    // const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await User.create({
      name: "Admin5",
      email,
      password,
      role: "admin",
    });

    const token = generateToken(admin);
    console.log("✅ Admin created:", admin);
    console.log("==== ADMIN TOKEN START ====");
    console.log(token);
    console.log("==== ADMIN TOKEN END ====");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin:", err);
    process.exit(1);
  }
};

createAdmin();

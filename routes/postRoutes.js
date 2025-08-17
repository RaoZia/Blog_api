const postControllers = require("../controllers/postControllers");
const { protect, isAdmin } = require("../middlewares/authMiddleware");

const express = require("express");
const router = express.Router();

// Public Routes
router.get("/posts", postControllers.getAllPost);
// router.get("/posts/:id", postControllers.getPostById);

// Protected Routes (only logged-in users)
router.post("/posts", protect, postControllers.createPost);
router.put("/posts/:id", protect, postControllers.updatePost);
router.delete("/posts/:id", protect, isAdmin, postControllers.deletePost);

module.exports = router;

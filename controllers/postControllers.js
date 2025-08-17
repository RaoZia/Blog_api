const Post = require("../models/postModel");

const createPost = async (req, res) => {
  const postData = await Post.create(req.body);
  res.send("New post added.");
};

const getAllPost = async (req, res, next) => {
  try {
    const getAllPost = await Post.find();
    res.send(getAllPost);
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res) => {
  const updatePost = await Post.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updatePost) {
    res.send("Post not found");
  } else {
    res.send("Post updated successfully");
  }
};

const deletePost = async (req, res) => {
  const delPost = await Post.findByIdAndDelete(req.params.id);
  if (!delPost) {
    res.send("post not found");
  } else {
    res.send("Post deleted successfully");
  }
};

module.exports = {
  createPost,
  getAllPost,
  updatePost,
  deletePost,
};

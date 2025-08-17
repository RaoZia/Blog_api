const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Post title is required"],
    },
    content: {
      type: String,
      required: [true, "Post content is required"],
    },
    author: {
      type: String,
      required: [true, "Author is required"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);

const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  targetBooks: Number,
  targetPages: Number,
  deadline: Date
});

module.exports = mongoose.model("Goal", goalSchema);
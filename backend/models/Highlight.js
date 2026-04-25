const mongoose = require("mongoose");

const highlightSchema = new mongoose.Schema({
  book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  content: String,
  page: Number
});

module.exports = mongoose.model("Highlight", highlightSchema);
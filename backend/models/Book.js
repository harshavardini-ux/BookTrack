const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
    title: String,
    author: String,
    totalPages: Number,
    currentPage: {type: Number, default: 0},
    status: {type: String, default: "reading"}
});

module.exports = mongoose.model("Book", bookSchema);
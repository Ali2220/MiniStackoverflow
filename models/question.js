const mongoose = require("mongoose");

const questionSchema = mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
  answers: [{ type: mongoose.Schema.Types.ObjectId, ref: "answer" }],
});

module.exports = mongoose.model('question', questionSchema)
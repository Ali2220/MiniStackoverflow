const mongoose = require("mongoose");

const answerSchema = mongoose.Schema({
  text: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
  question: { type: mongoose.Schema.Types.ObjectId, ref: "question" },
});

module.exports = mongoose.model("answer", answerSchema);

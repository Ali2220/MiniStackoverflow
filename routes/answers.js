const express = require("express");
const router = express.Router({ mergeParams: true });
const isLoggedIn = require("../middlewares/isLoggedIn");
const answerModel = require("../models/answer");
const questionModel = require("../models/question");

router.post("/", isLoggedIn, async (req, res) => {
  const { text } = req.body;
  const question = await questionModel.findById(req.params.id);
  const answer = await answerModel.create({
    text,
    author: req.user.id,
    question: req.params.id,
  });
  question.answers.push(answer);
  await answer.save();
  await question.save();

  res.redirect(`/questions/${question._id}`);
});

module.exports = router;

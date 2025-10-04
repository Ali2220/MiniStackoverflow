const answerModel = require("../models/answer");
const questionModel = require("../models/question");

// POST → /questions/:id/answers
exports.createAnswer = async (req, res) => {
  try {
    const { text } = req.body;
    const questionId = req.params.id;

    const question = await questionModel.findById(questionId);
    if (!question) {
      req.flash("error", "Question not found!");
      return res.redirect("/questions");
    }

    const answer = await answerModel.create({
      text,
      author: req.user.id,
      question: questionId,
    });

    question.answers.push(answer._id);

    await answer.save();
    await question.save();

    req.flash("success", "Answer added successfully!");
    res.redirect(`/questions/${questionId}`);
  } catch (error) {
    console.error(error);
    req.flash("error", "Something went wrong while posting your answer.");
    res.redirect(`/questions/${req.params.id}`);
  }
};

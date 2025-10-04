const questionModel = require("../models/question");

// ✅ Get all questions
exports.getAllQuestions = async (req, res) => {
  const questions = await questionModel.find().populate("author");
  res.render("questions/index", { questions });
};

// ✅ Search questions
exports.searchQuestions = async (req, res) => {
  const { query } = req.query;
  let regex = new RegExp(query, "i");
  let questions = await questionModel.find({ title: regex }).populate("author");
  res.render("questions/index", { questions });
};

// ✅ Render form for new question
exports.newQuestionForm = (req, res) => {
  res.render("questions/new");
};

// ✅ Create a new question
exports.createQuestion = async (req, res) => {
  const { title, body } = req.body;
  await questionModel.create({
    title,
    body,
    author: req.user.id,
  });
  res.redirect("/questions");
};

// ✅ Get single question
exports.getSingleQuestion = async (req, res) => {
  const question = await questionModel
    .findById(req.params.id)
    .populate("author")
    .populate({
      path: "answers",
      populate: {
        path: "author",
      },
    });

  const user = req.user;
  res.render("questions/show", { question, user });
};

// ✅ Edit question form
exports.editQuestionForm = async (req, res) => {
  const question = await questionModel.findById(req.params.id);
  res.render("questions/edit", { question });
};

// ✅ Update question
exports.updateQuestion = async (req, res) => {
  const { title, body } = req.body;
  await questionModel.findByIdAndUpdate(req.params.id, { title, body });
  res.redirect(`/questions/${req.params.id}`);
};

// ✅ Delete question
exports.deleteQuestion = async (req, res) => {
  await questionModel.findByIdAndDelete(req.params.id);
  res.redirect("/questions");
};

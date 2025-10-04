const express = require("express");
const router = express.Router();
const isLoggedIn = require("../middlewares/isLoggedIn");
const questionController = require("../controllers/questionController");

// Routes ↓
router.get("/search", questionController.searchQuestions);
router.get("/", questionController.getAllQuestions);
router.get("/new", isLoggedIn, questionController.newQuestionForm);
router.post("/", isLoggedIn, questionController.createQuestion);
router.get("/:id", isLoggedIn, questionController.getSingleQuestion);
router.get("/:id/edit", isLoggedIn, questionController.editQuestionForm);
router.post("/:id/update", isLoggedIn, questionController.updateQuestion);
router.post("/:id/delete", isLoggedIn, questionController.deleteQuestion);

module.exports = router;

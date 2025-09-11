const express = require("express");
const router = express.Router();
const questionModel = require("../models/question");
const isLoggedIn = require("../middlewares/isLoggedIn");

router.get("/", async (req, res) => {
  const questions = await questionModel.find().populate("author"); // author ki details sath mei le ayein.
  res.render("questions/index", { questions });
});

router.get("/new", isLoggedIn, (req, res) => {
  res.render("questions/new");
});

router.post("/", isLoggedIn, async (req, res) => {
  const { title, body } = req.body;
  const question = await questionModel.create({
    title,
    body,
    author: req.user.id,
  });
  res.redirect(`/questions/${question._id}`);
});

router.get("/:id", isLoggedIn, async (req, res) => {
  const question = await questionModel
    .findById(req.params.id)
    .populate("author")
    .populate({
      path: "answers",
      populate: {
        path: "author", //Nested Populate: jis user ne answer dia hai, aus ki details bhi le ayein
      },
    });

  const user = req.user;
  res.render("questions/show", { question, user });
});

router.get("/:id/edit", isLoggedIn, async (req, res) => {
  const question = await questionModel.findById(req.params.id);
  res.render("questions/edit", { question });
});

router.post("/:id/update", isLoggedIn, async (req, res) => {
  const { title, body } = req.body;
  const question = await questionModel.findOneAndUpdate(
    { _id: req.params.id },
    { title, body },
    { new: true }
  );

  const id = req.params.id;

  res.redirect(`/questions/${id}`);
});

module.exports = router;

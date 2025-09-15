const express = require("express");
const router = express.Router();
const questionModel = require("../models/question");
const isLoggedIn = require("../middlewares/isLoggedIn");

router.get('/search', async(req, res) => {
  const {query} = req.query
  let regex = new RegExp(query, 'i')
  let questions = await questionModel.find({title: regex})
  res.render('questions/index', {questions})
})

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
  res.redirect(`/questions`);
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

router.post("/:id/delete", isLoggedIn, async (req, res) => {
  const id = req.params.id;
  await questionModel.findByIdAndDelete(id);
  res.redirect("/questions");
});




module.exports = router;

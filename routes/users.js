const express = require("express");
const router = express.Router();
const userModel = require("../models/user");
const user = require("../models/user");

router.get("/register", (req, res) => {
  const error = req.flash("error");
  const success = req.flash("success");
  res.render("users/register", { error, success });
});

router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (user) {
    req.flash("error", "User Already Registered");
    res.redirect("/users/register");
  } else {
    const user = await userModel.create({
      email,
      password,
    });
    req.flash("success", "Successfully Registered! Now You can Login");
    res.redirect("/users/register");
  }
});

module.exports = router;

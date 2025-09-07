const express = require("express");
const router = express.Router();
const userModel = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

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
    bcrypt.genSalt(10, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        const user = await userModel.create({
          email,
          password: hash,
        });
        let token = jwt.sign(
          { email: user.email, id: user._id },
          process.env.JWT_KEY
        );
      });
    });

    req.flash("success", "Successfully Registered! Now You can Login");
    res.redirect("/users/register");
  }
});

// Login Form
router.get("/login", (req, res) => {
  const error = req.flash("error");
  res.render("users/login", {error});
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });
  if (!user) {
    req.flash("error", "Invalid Credentials!");
    return res.redirect("/users/login");
  }

  bcrypt.compare(password, user.password, (err, result) => {
    if (result) {
      let token = jwt.sign(
        { email: user.email, id: user._id },
        process.env.JWT_KEY
      );
      res.cookie("token", token);
      res.redirect("/questions");
    } else {
      req.flash("error", "Invalid Credentials");
      res.redirect("/users/login");
    }
  });
});

router.get('/logout', (req, res) => {
    res.clearCookie('token')
    res.redirect('/users/login')
})

module.exports = router;

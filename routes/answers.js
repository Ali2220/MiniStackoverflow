const express = require("express");
const router = express.Router({ mergeParams: true });
const isLoggedIn = require("../middlewares/isLoggedIn");
const answerController = require('../controllers/answerController')

router.post("/", isLoggedIn, answerController.createAnswer);

module.exports = router;

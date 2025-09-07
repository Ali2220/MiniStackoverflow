let jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  if (!req.cookies.token) {
    return res.redirect("/users/login");
  }
  try {
    let data = jwt.verify(req.cookies.token, process.env.JWT_KEY);
    req.user = data;
    next();
  } catch (err) {
    console.log("Jwt Error", err.message);
    return res.redirect("/users/login");
  }
};

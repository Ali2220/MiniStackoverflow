require("dotenv").config(); // .env file se variables load karne ke liye.
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");
const MongoStore = require("connect-mongo");
const methodOverride = require("method-override");
const logger = require("morgan");
const cookieParser = require("cookie-parser");
const app = express();

// DATABASE CONNECTION
mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log("MongoDb Connected"))
  .catch((err) => console.log("MongoDb Connection Error:", err));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// app.use(logger('dev'))
app.use(express.json()); // jo bhi client (browser) JSON data bheje, use samajh lo aur JavaScript object mai convert kar do.
app.use(cookieParser());
app.use(express.urlencoded({ extended: true })); // form data parse krne ke liye
app.use(express.static(path.join(__dirname, "public"))); // static files serve krne ke liye
app.use(methodOverride("_method")); // // PUT/DELETE requests ke liye
app.use(
  session({
    resave: false,
    saveUninitialized: false,
    secret: process.env.SESSION_SECRET,
    store: MongoStore.create({ mongoUrl: process.env.DB_URL }),
    cookie: {
      httpOnly: true,
      expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);
app.use(flash());

// Middleware to make user data available in all templates
app.use((req, res, next) => {
  res.locals.currentUser = req.session.userId; //User ID ko har EJS file mein available karwayein
  next();
});

// Routes
const userRoutes = require("./routes/users");
const questionRoutes = require("./routes/questions");
const answerRoutes = require("./routes/answers");

app.use("/users", userRoutes);
app.use("/questions", questionRoutes);
app.use("/questions/:id/answers", answerRoutes); // Nested Routes

app.get("/", (req, res) => {
  res.render("home");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

module.exports = app;

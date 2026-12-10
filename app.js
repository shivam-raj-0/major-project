if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}

const express = require("express");
const app = express();
const path = require("path");
const PORT = process.env.PORT || 8080;
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMata = require("ejs-mate");
const expressError = require("./utils/expressError.js");
const ListingRouter = require("./routers/listing.js");
const ReviewRouter = require("./routers/review.js");
const userRouter = require("./routers/user.js");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const user = require("./models/user.js");

const mongoURL = process.env.MONGO_ATLAS_URL;

const store = MongoStore.create({
  mongoUrl: mongoURL,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error", () => {
  console.log("Error in mongosession store", err);
});

const sessionOption = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expire: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(mongoURL);
}

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.engine("ejs", ejsMata);

app.use(session(sessionOption));
app.use(cookieParser("secretcode"));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(user.authenticate()));

passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());

app.use((req, res, next) => {
  res.locals.msg = req.flash("success");
  res.locals.err = req.flash("error");
  res.locals.checkPassword = req.flash("check-password");
  res.locals.del = req.flash("delete");
  res.locals.currUser = req.user;
  res.locals.currUrl = req.originalUrl;
  next();
});

app.use("/listing", ListingRouter);
app.use("/listing/:id/review", ReviewRouter);
app.use("/", userRouter);

app.get("/", (req, res) => {
    res.redirect("/listing");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

app.all("/*splat", (req, res, next) => {
  next(new expressError(404, "page not found"));
});

app.use((err, req, res, next) => {
  let { status = 500, message = "something want to wrong" } = err;
  // res.status(status).send(message)
  res.render("./listings/error.ejs", { message });
});

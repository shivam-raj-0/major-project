const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../utils/middleware.js");
const Usercontroll = require("../controller/user.js");

router
  .route("/signup")
  .get(Usercontroll.render_singup)
  .post(wrapAsync(Usercontroll.signup));

router.get("/login", Usercontroll.login);

router.post(
  "/logined",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  Usercontroll.logined,
);

router.get("/logout", Usercontroll.logout);

module.exports = router;

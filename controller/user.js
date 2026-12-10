const user = require("../models/user.js");

module.exports.login = (req, res) => {
  if (req.query.redirect) {
    req.session.redirectUrl = req.query.redirect;
  }
  res.render("./authentication/login.ejs");
};

module.exports.render_singup = (req, res) => {
  res.render("./authentication/signup.ejs");
};

module.exports.signup = async (req, res) => {
  try {
    let { username, email, password, conformPassword } = req.body;

    let newUser = new user({
      username,
      email,
    });

    // Password match check
    if (password !== conformPassword) {
      req.flash("check-password", "Password & Conform Password don't match");
      return res.redirect("/signup");
    }

    let registerUser = await user.register(newUser, `${conformPassword}`);

    req.flash("success", "You are successfully signup!!");
    res.redirect("/login");
  } catch (err) {
    req.flash("error", "Username was alredy exist");
    res.redirect("/signup");
  }
};

module.exports.logined = async (req, res) => {
  req.flash("success", "🏡 Login successful! Start exploring new listings.");
  const redirectUrl = res.locals.redirectUrl || "/listing";
  res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "Your are successfully logout!");
    res.redirect("/listing");
  });
};

const listing = require("../models/listing.js");
const review = require("../models/review.js");
const { reviewSchema } = require("../schema.js");
const { listingSchema } = require("../schema.js");
const expressError = require("../utils/expressError.js");


module.exports.isLogined = (req, res, next) => {

  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "Please logined our website!!")
    return res.redirect("/login")
  }
  next()
}

module.exports.saveRedirectUrl = ((req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl
  }
  next()
})

module.exports.isOwner = (async (req, res, next) => {
  let { id } = req.params;
  let Listing = await listing.findById(id);
  if (!Listing.owner._id.equals(res.locals.currUser._id)) {
    req.flash("error", "You don't have permission")
    return res.redirect(`/listing/${id}`)
  }
  next();
})

module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new expressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new expressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.isReviewauthor = (async (req, res, next) => {
  let { id, review_id } = req.params;
  let Review = await review.findById(review_id);
  if (!Review.author._id.equals(res.locals.currUser._id)) {
    req.flash("error", "You are not the author in this review")
    return res.redirect(`/listing/${id}`)
  }
  next();
})
const express = require("express");
const router = express.Router({ mergeParams: true })
const wrapAsync = require("../utils/wrapAsync.js")
const {validateReview, isLogined , isReviewauthor} = require("../utils/middleware.js")
const Reviewcontroll = require("../controller/review.js");


router.post("/", isLogined, validateReview, wrapAsync(Reviewcontroll.show_review));

router.delete("/:review_id",isReviewauthor, wrapAsync(Reviewcontroll.delete_review));

module.exports = router
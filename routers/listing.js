const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {
  isLogined,
  isOwner,
  validateListing,
} = require("../utils/middleware.js");
const Listingscontroll = require("../controller/listing.js");
const { render } = require("ejs");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/new")
  .get(wrapAsync(Listingscontroll.new))
  .post(
    isLogined,
    upload.single("listing[img]"),
    validateListing,
    wrapAsync(Listingscontroll.resister),
  );

router
  .route("/:id")
  .get(wrapAsync(Listingscontroll.listing_details))
  .put(
    isLogined,
    isOwner,
    upload.single("listing[img]"),
    wrapAsync(Listingscontroll.listing_update),
  )
  .delete(isLogined, isOwner, wrapAsync(Listingscontroll.listing_delete));

router.get("/", wrapAsync(Listingscontroll.index));

router.get("/:id/edit", isOwner, wrapAsync(Listingscontroll.edit_details));

module.exports = router;

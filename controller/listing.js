const listing = require("../models/listing.js");

module.exports.index = async (req, res, next) => {
  let allListings = await listing.find();
  res.render("./listings/home.ejs", { allListings });
};

module.exports.listing_details = async (req, res) => {
  let { id } = req.params;
  let listing_details = await listing
    .findById(id)
    .populate({ path: "review", populate: { path: "author" } })
    .populate("owner");
  if (!listing_details) {
    req.flash("error", "This listing was not not avalilable");
    return res.redirect("/listing");
  }
  res.render("./listings/show.ejs", { listing_details });
};

module.exports.new = async (req, res) => {
  res.render("./listings/new.ejs");
};

module.exports.edit_details = async (req, res) => {
  let { id } = req.params;
  let listing_details = await listing.findById(id);
  if (!listing_details) {
    req.flash("error", "This listing was not not avalilable");
    return res.redirect("/listing");
  }
  res.render("./listings/edit.ejs", { listing_details });
};

module.exports.resister = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;

  const newListing = new listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.img = { url, filename };
  console.log(newListing.pin_location);
  await newListing.save();
  req.flash("success", "user resister successfull!!");
  res.redirect("/listing");
};

module.exports.listing_update = async (req, res) => {
  let { id } = req.params;
  let updateData = { ...req.body };

  if (req.body.latitude && req.body.longitude) {
    updateData.pin_location = {
      latitude: req.body.latitude,
      longitude: req.body.longitude,
    };
  }
  
  let Listing = await listing.findByIdAndUpdate(id, updateData);

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    Listing.img = { url, filename };
    await Listing.save();
  }

  req.flash("success", "Your listing was updated");
  res.redirect(`/listing/${id}`);
};

module.exports.listing_delete = async (req, res) => {
  let { id } = req.params;
  let del = await listing.findByIdAndDelete(id);
  req.flash("delete", "Your listing was deleted");
  res.redirect("/listing");
};

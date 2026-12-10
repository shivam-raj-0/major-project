const review = require("../models/review.js")
const listing = require("../models/listing.js");

module.exports.show_review = async (req, res) => {
    let { id } = req.params
    let Listing = await listing.findById(id)
    let newReview = new review(req.body.review)
    newReview.author = req.user._id

    Listing.review.push(newReview)
    await newReview.save()
    await Listing.save()
    res.redirect(`/listing/${id}`)
}

module.exports.delete_review = async (req, res) => {
    let { id, review_id } = req.params;
    await listing.findByIdAndUpdate(id, { $pull: { review : review_id } })
    await review.findByIdAndDelete(review_id);
    res.redirect(`/listing/${id}`);
}
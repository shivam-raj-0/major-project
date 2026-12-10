
const Joi = require('joi');
const listing = require("./models/listing.js");
const review = require('./models/review');

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        country: Joi.string().required(),
        location: Joi.string().required(),
        price: Joi.number().required().min(0),
        img: Joi.string().allow("", null),

        pin_location: Joi.object({
            latitude: Joi.number().required(),
            longitude: Joi.number().required()
        }).required()

    }).required(),
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        comment: Joi.string().required(),
        rating: Joi.number().min(0).max(5),
        date: Joi.date().allow("", null)
    }).required(),
});

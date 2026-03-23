const Joi = require('joi');
const review = require('./models/review');

module.exports.listingSchema = Joi.object({
    
  title: Joi.string().required(),
  description: Joi.string().required(),
  image: Joi.string().allow("", null),
  price: Joi.number().positive().required().min(0),
  location: Joi.string().required(),
  country: Joi.string().required(),
  category: Joi.string().valid(
    "Trending",
    "Villa",
    "Boating",
    "Mountains",
    "Farms",
    "Castle",
    "Beach",
    "Pools",
    "Arctic",
    "Camping"
  ).required()
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({  
  comment: Joi.string().required(), 
  rating: Joi.number().integer().min(1).max(5).required()
  }).required(),
});


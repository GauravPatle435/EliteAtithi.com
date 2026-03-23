const express = require("express");
const router = express.Router({mergeParams: true});


const asyncWrap = require('../public/utils/asyncwrap.js'); 
const ExpressError = require('../public/utils/ExpressError.js'); 
const { reviewSchema} = require('../Schema.js'); 
const Listing = require('../models/listing.js');
const Review = require('../models/review.js');
const { merge } = require("./listings.js");
const {isloggedin, validateReview, isReviewAuthor } = require('../middleware.js');
const reviewController = require('../controllers/reviews.js');

// review routes
router.post("/", isloggedin, validateReview, asyncWrap(reviewController.createReview));

 // Delete review route
router.delete("/:reviewId/delete", isloggedin, isReviewAuthor, asyncWrap(reviewController.deleteReview)); 


module.exports = router;
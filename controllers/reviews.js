const Listing = require('../models/listing');
const Review = require('../models/review');


module.exports.createReview = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  const newreview = new Review(req.body.review);
  newreview.author = req.user._id; // Set the author of the review to the current user
  listing.reviews.push(newreview);
  await newreview.save(); 
  await listing.save();
  req.flash('success', 'Review created successfully!'); 
  res.redirect(`/listings/${id}`);
};

module.exports.deleteReview = async (req, res) => {
  const { id, reviewId } = req.params;
  await Review.findByIdAndDelete(reviewId);
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  req.flash('success', 'Review deleted successfully!'); 
  res.redirect(`/listings/${id}`);
};
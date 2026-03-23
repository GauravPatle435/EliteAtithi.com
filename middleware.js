const Listing = require('./models/listing.js');
const Review = require('./models/review.js');   
const { listingSchema, reviewSchema } = require('./Schema.js');
const ExpressError = require('./public/utils/ExpressError.js'); 




// module.exports.isloggedin = (req,res,next )=>{
//     if(!req.isAuthenticated()){
//         req.session.redirectTo = req.originalUrl;
//         req.flash('error', 'You must be logged  in first!');
//         return res.redirect('/login');
//     }
//     next(); 
// }

module.exports.isloggedin = (req,res,next )=>{
    if(!req.isAuthenticated()){
        // ✅ extract listing id
        const match = req.originalUrl.match(/\/listings\/([^\/]+)/);
        if (match) {
            req.session.redirectTo = `/listings/${match[1]}`;
        } else {
            req.session.redirectTo = req.originalUrl;
        }

        req.flash('error', 'You must be logged in first!');
        return res.redirect('/login');
    }
    next(); 
}

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectTo) {
        res.locals.redirectUrl = req.session.redirectTo;
    }
    next();
};  

module.exports.isOwner = async (req, res, next) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing.owner.equals(req.user._id)) {
        req.flash('error', 'You are not the owner of this listing.');
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body); 
  // console.log('Validation error:', error); // Debugging line  
  if (error) {
    const errorMessage = error.details.map(el => el.message).join(', ');
    return next(new ExpressError(400, errorMessage));
  }
  next();
};

module.exports.validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body); 
  // console.log('Validation error:', error); // Debugging line  
  if (error) {
    const errorMessage = error.details.map(el => el.message).join(', ');
    return next(new ExpressError(400, errorMessage));
  }
  next();
};

// module.exports.isReviewAuthor = async (req, res, next) => {
//     const { id, reviewId } = req.params;
//     const review = await Review.findById(reviewId);
//     if (!review.author.equals(req.user._id)) {
//         req.flash('error', 'You are not the author of this review.');
//         return res.redirect(`/listings/${id}`);
//     }
//     next();
// };

module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewId } = req.params;

    const review = await Review.findById(reviewId);

    // ✅ check review exists
    if (!review) {
        req.flash('error', 'Review not found');
        return res.redirect(`/listings/${id}`);
    }

    // ✅ check user exists (extra safety)
    if (!req.user) {
        req.flash('error', 'You must be logged in');
        return res.redirect('/login');
    }

    // ✅ correct comparison
    if (!review.author.equals(req.user._id)) {
        req.flash('error', 'You are not the author of this review.');
        return res.redirect(`/listings/${id}`);
    }

    next();
};
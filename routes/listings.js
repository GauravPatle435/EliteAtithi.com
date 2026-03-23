const express = require("express");
const router = express.Router();
const multer = require("multer");
const { storage } = require("../Cloudconfig.js");
const upload = multer({ storage }); 

const asyncWrap = require('../public/utils/asyncwrap.js'); 
const ExpressError = require('../public/utils/ExpressError.js'); 
const {listingSchema} = require('../Schema.js'); 
const Listing = require('../models/listing.js'); 
const {isloggedin, isOwner, validateListing } = require('../middleware.js'); 
const { index } = require("../controllers/listings.js");

const listingController = require('../controllers/listings.js');  


router
 .route("/")
 .get(asyncWrap( listingController.index))
 .post(isloggedin,upload.single("image"), validateListing,  asyncWrap(listingController.createListing));


//Index Route
//router.get("/", asyncWrap( listingController.index));
//  Create Route
//router.post("/", isloggedin, validateListing, asyncWrap(listingController.createListing));


//New Route
router.get("/new", isloggedin, listingController.renderNewForm);

router
 .route("/:id")
 .get(asyncWrap(listingController.showListing))
 .put(isloggedin, isOwner, upload.single("image"), validateListing, asyncWrap(listingController.updateListing));


//show Route
//router.get("/:id", asyncWrap(listingController.showListing));
// Update Route
//router.put("/:id", isloggedin, isOwner, validateListing, asyncWrap(listingController.updateListing));
  

// Edit Route
router.get("/:id/edit", isloggedin, isOwner, asyncWrap(listingController.renderEditForm));


// Delete Route
router.delete("/:id/delete", isloggedin, isOwner, asyncWrap(listingController.deleteListing));

module.exports = router;
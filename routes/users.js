const express = require("express");
const router = express.Router({mergeParams: true});

const asyncWrap = require('../public/utils/asyncwrap.js');
const ExpressError = require('../public/utils/ExpressError.js'); 
const { userSchema} = require('../Schema.js'); 
const User = require('../models/user.js');  
const passport = require('passport');
const{saveRedirectUrl} = require('../middleware.js');
const userController = require('../controllers/users.js');


router
 .route("/signup")
 .get( userController.renderSignupForm )
 .post( asyncWrap(userController.signup)); 
 
// signup routes
//router.get('/signup', userController.renderSignupForm );
// Handle user registration
//router.post('/signup', asyncWrap(userController.signup));    


router
 .route("/login")
 .get(userController.renderLoginForm )
 .post( saveRedirectUrl,
   passport.authenticate('local', { failureFlash: true, failureRedirect: '/login' }), 
   asyncWrap(userController.login));

// login routes
//router.get('/login', userController.renderLoginForm );
// Handle user login
//router.post('/login', saveRedirectUrl,
//   passport.authenticate('local', { failureFlash: true, failureRedirect: '/login' }), 
//   asyncWrap(userController.login));


// logout route   
router.get('/logout', userController.logout);


module.exports = router;    
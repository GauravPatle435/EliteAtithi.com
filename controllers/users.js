const User = require('../models/user');


module.exports.renderSignupForm = (req, res) => {
  res.render('signup.ejs');
};

module.exports.signup = async (req, res) => {
  try {
     const { username, email, password } = req.body;
  const user = new User({ username, email });
  const registeredUser = await User.register(user, password);
    req.login(registeredUser, (err) => {
      if (err){ return next(err); }
      else {
        req.flash('success', 'Welcome to Real Estate App!');
        res.redirect('/listings');
   }  });
  
  } catch (e) {
    req.flash('error', e.message);
    res.redirect('/signup');
  } 
 
};

module.exports.renderLoginForm = (req, res) => {
  res.render('login.ejs');
};

module.exports.login = async (req, res) => {
   req.flash('success', 'Welcome back to the real estate app!');
    const redirectUrl = res.locals.redirectUrl || '/listings';
   res.redirect(redirectUrl);
};

module.exports.logout = (req, res) => {
  req.logout((err) => {
    if (err) { return next(err); }
    req.flash('success', 'You have been logged out!');
    res.redirect('/listings');
  });
};
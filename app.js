if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}


const express = require('express');
const app = express();
const port = 3030;
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const engine = require('ejs-mate');
const session = require('express-session');
const MongoStore = require("connect-mongo").default;
const flash = require('connect-flash'); 
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js'); 

 
const ExpressError = require('./public/utils/ExpressError.js'); 
 
const listings = require('./routes/listings.js');
const reviews = require('./routes/reviews.js');
const users = require('./routes/users.js');

// const MONGO_URI = 'mongodb://localhost:27017/realestate';
const dburl = process.env.MONGO_URI;
mongoose.connect(dburl)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Error connecting to MongoDB:', err)); 
 
  app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method')); 
app.engine('ejs', engine);
app.use(express.static(path.join(__dirname, 'public')));  

const store = MongoStore.create({
  mongoUrl: process.env.MONGO_URI,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600
});

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
     expires: Date.now() + 1000 * 60 * 60 * 24 * 7, 
     maxAge: 1000 * 60 * 60 * 24 * 7,
     httpOnly: true  
  },
};

app.get("/", (req, res) => {
  res.redirect("/listings");
});


app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());    

app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currentUser = req.user;
  res.locals.category = req.query.category || "";
  res.locals.search = req.query.search || "";

  next();
});


app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);
app.use("/", users);


  app.use( (req, res, next) => {
   next(new ExpressError(404, 'Page Not Found'));
  });


app.use((err, req, res, next) => {
  let { statusCode=500, message='Something went wrong!'  } = err;
  // res.status(statusCode).send(message);
  res.status(statusCode).render('error.ejs', { err  });
}); 


app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
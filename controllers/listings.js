const Listing = require('../models/listing');


module.exports.index = async (req, res) => {
  const { category, search } = req.query;

  let query = {};

  // 🔹 Category filter
  if (category) {
    query.category = category;
  }

  // 🔹 Search filter (title + location + country & price)
  if (search) {
  const num = parseInt(search);

  query.$or = [
    { title: { $regex: search, $options: "i" } },
    { location: { $regex: search, $options: "i" } },
    { country: { $regex: search, $options: "i" } }

  ];

  if (!isNaN(num)) {
    query.$or.push({ price: num });
  }
}
  

  const allListings = await Listing.find(query);

  res.render("index.ejs", { 
    allListings, 
    category,
    search 
  });
};

module.exports.renderNewForm = (req, res) => {
  res.render("new.ejs");
};

module.exports.showListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id).populate({ path: 'reviews', populate: { path: 'author' } }).populate('owner');
  if(!listing){
    req.flash('error', 'Listing you are requested does not exist!'); 
     return res.redirect("/listings");
  }
  res.render("show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;
  
    // console.log(req.body);   // debug
    let { title, description, image, price, location, country } = req.body;
    const newListing = new Listing(req.body);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };
    newListing.category = req.body.category;
    await newListing.save();
    req.flash('success', 'Listing created successfully!');  
    res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if(!listing){
    req.flash('error', 'Listing you are requested does not exist!'); 
     return res.redirect("/listings");
  }
  res.render("edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
  const { id } = req.params;
  const { title, description, image, category, price, location, country } = req.body;
   let listing = await Listing.findByIdAndUpdate(id, { title, description, image,category, price, location, country });
    
  if(typeof req.file !== 'undefined'){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save(); 
  }
  req.flash('success', 'Listing updated successfully!'); 
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash('success', 'Listing deleted successfully!'); 
  res.redirect("/listings");
};
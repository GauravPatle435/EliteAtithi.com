const mongoose = require("mongoose");
const review = require("./review");
const { urlencoded } = require("express");

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true, 
  },

  image: {
      url: String,
      filename: String,
      
    },
  

  price: {
    type: Number,
    required: true,
    
  },

  location: {
    type: String,
    required: true,
  },

  country: {
    type: String,
    required: true, 
  },

  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review"
    }
  ],

  owner:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  category: {
  type: String,
  enum: [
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
  ],
  default: "Trending"
}
    
});

 listingSchema.post("findOneAndDelete", async function (listings) {
  if (listings) {
    await review.deleteMany({ _id: {$in: listings.reviews}
    });
  }
});


const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    default: "",
    set: (v) => v === "" ? "" : v,
  },

  price: {
    type: Number,
    required: true,
  },

  location: {
    type: String,

  },

  country: {
    type: String,
  },

  days: {
    type: Number,
  },

  famousplaces: {
    type: String, 
  },

   itrenary: {
    type: String,
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
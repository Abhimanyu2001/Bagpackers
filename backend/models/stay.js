const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const staySchema = new Schema({
  title: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  images: {
    type: String,
    default: "",
    set: (v) => (v === "" ? "" : v),
  },

  // 👇 New field to connect Stay with a Listing (trip)
  listingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Listing",
    required: true, // ✅ make sure every stay is linked to some listing
  },
});

const Stay = mongoose.model("Stay", staySchema);
module.exports = Stay;

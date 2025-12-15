const mongoose = require("mongoose");
const initData = require("./data"); // trips data
const Listing = require("../models/listings");
const Stay = require("../models/stay");
const stayData = require("./sampleStay"); // stays data

main()
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/bagpackers");
}

const initDB = async () => {
  await Listing.deleteMany({});
  const listings = await Listing.insertMany(initData.data);
  console.log(" Listings DB initialized");

  return listings;
};

const initializeStayDB = async (listings) => {
  await Stay.deleteMany({});

const staysWithListing = stayData.data
  .map((stay) => {
    // Try to match by location first
    let listing = listings.find(
      (l) => l.location.toLowerCase() === stay.location.toLowerCase()
    );

    // If no match, fallback to country
    if (!listing) {
      listing = listings.find(
        (l) => l.country.toLowerCase() === stay.location.toLowerCase()
      );
    }

    if (!listing) return null; // skip if nothing matches
    return { ...stay, listingId: listing._id };
  })
  .filter(Boolean);


  await Stay.insertMany(staysWithListing);
  console.log(" Stay DB initialized");
};

const run = async () => {
  const listings = await initDB();
  await initializeStayDB(listings);
  mongoose.connection.close();
};

run();

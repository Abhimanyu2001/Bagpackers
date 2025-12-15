const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const session = require("express-session");
const cors = require("cors");
const User = require("./models/User");
const Listing = require("./models/listings");
const Stay = require("./models/stay"); // ✅ import Stay model

const app = express();

app.use(cors());
app.use(express.json());
app.use(
  session({
    secret: "supersecretkey",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

main()
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/bagpackers");
}

// ✅ Routes
app.get("/api", (req, res) => {
  res.json({ message: "Hello from Express backend!" });
});

// ✅ Get all listings
app.get("/api/listings", async (req, res) => {
  try {
    const allListings = await Listing.find({});
    res.json(allListings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch listings" });
  }
});

// ✅ Get single listing
app.get("/api/listings/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
      return res.status(404).json({ error: "Listing not found" });
    }

    res.json(listing);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch listing" });
  }
});

// ✅ Get all stays
app.get("/api/stays", async (req, res) => {
  try {
    const allStays = await Stay.find({});
    res.json(allStays);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stays" });
  }
});

// ✅ Get single stay
app.get("/api/stays/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const stay = await Stay.findById(id);

    if (!stay) {
      return res.status(404).json({ error: "Stay not found" });
    }
    res.json(stay);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stay" });
  }
});

// ✅ Get stays related to a specific listing
app.get("/api/listings/:id/stays", async (req, res) => {
  try {
    const { id } = req.params;
    const stays = await Stay.find({ listingId: id });
    res.json(stays);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch related stays" });
  }
});



const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});

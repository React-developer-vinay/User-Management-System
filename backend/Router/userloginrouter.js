const express = require("express");
const router = express.Router();
const userlogin = require("../model/userlogin");

// 🔒 Middleware to check if user is admin
const verifyAdmin = async (req, res, next) => {
  try {
    const userId = req.body.adminId; // Admin's ID ko bhejenge request body mein

    if (!userId) {
      return res.status(401).json({ message: "Admin authentication required" });
    }

    const admin = await userlogin.findById(userId);

    if (!admin || admin.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Only admins can perform this action" });
    }

    req.admin = admin;
    next();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//login user
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔍 user dhoondo
    const user = await userlogin.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔐 password match
    if (user.password !== password) {
      return res.status(401).json({ message: "Wrong password" });
    }

    res.status(200).json({
      message: "Login successful",
      role: user.role,
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//register user
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 🔍 pehle check karo user already hai ya nahi
    const existingUser = await userlogin.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 🆕 naya user banao - ALWAYS "user" role, ignore any admin requests from frontend
    const newUser = new userlogin({
      name,
      email,
      password,
      role: "user", // Force user role - security measure
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔐 Make user an admin - ADMIN KO ADMIN BANATA HAI
router.post("/make-admin", verifyAdmin, async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await userlogin.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(400).json({ message: "User is already an admin" });
    }

    // Upgrade user to admin
    user.role = "admin";
    await user.save();

    res.status(200).json({
      message: `User ${user.name} is now an admin`,
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔓 Revoke admin access
router.post("/revoke-admin", verifyAdmin, async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await userlogin.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "user") {
      return res.status(400).json({ message: "User is not an admin" });
    }

    // Downgrade admin to user
    user.role = "user";
    await user.save();

    res.status(200).json({
      message: `${user.name} is no longer an admin`,
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔍 Search user by ID (MongoDB _id या Email दोनों)
router.get("/search/:id", async (req, res) => {
  try {
    const searchId = req.params.id;

    if (!searchId) {
      return res.status(400).json({ message: "ID is required" });
    }

    let user = null;

    // पहले email से search करने की कोशिश करो (सबसे सुरक्षित)
    user = await userlogin.findOne({ email: searchId });

    // अगर email से नहीं मिला तो MongoDB ObjectId से try करो
    if (!user) {
      // Check if it's a valid MongoDB ObjectId format (24 hex characters)
      const mongoose = require("mongoose");
      if (mongoose.Types.ObjectId.isValid(searchId)) {
        try {
          user = await userlogin.findById(searchId);
        } catch (err) {
          // Invalid ObjectId format, continue searching
        }
      }
    }

    if (!user) {
      return res
        .status(404)
        .json({
          message: "User not found. Try searching with email or MongoDB ID.",
        });
    }

    res.status(200).json({
      message: "User found",
      user,
    });
  } catch (err) {
    res.status(500).json({ message: "Error searching user: " + err.message });
  }
});

module.exports = router;

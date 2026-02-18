const express = require('express')
const router = express.Router()
const User = require('../model/usermodel')

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find()
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET single user
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findOne({id:req.params.id})
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// CREATE user
router.post('/', async (req, res) => {
   try {
    const { id, name, email } = req.body;

    // 1️⃣ check id aayi ya nahi
    if (!id) {
      return res.status(400).json({ message: "id is required" });
    }

    // 2️⃣ check duplicate id
    const existingUser = await User.findOne({ id });
    if (existingUser) {
      return res.status(400).json({ message: "id already exists" });
    }

    // 3️⃣ create user
    const newUser = new User({
      id,
      name,
      email
    });

    await newUser.save();

    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
})

// UPDATE user
router.put('/:id', async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate(
     {id:req.params.id},
      req.body,
      { new: true }
    )
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" })
    }
    res.json(updatedUser)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// DELETE user
router.delete('/:id', async (req, res) => {
  try {
    const deletedUser = await User.findOneAndDelete({id:req.params.id})
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" })
    }
    res.json(deletedUser)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router

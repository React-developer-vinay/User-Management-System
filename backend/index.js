const express = require("express");
const app = express();
const cors = require("cors");

const mongoose = require("mongoose");
const userRouter = require("./Router/userrouter");
const userlogin = require("./Router/userloginrouter");
const UserLogin = require("./model/userlogin");

// const user=require('./model/usermodel.js')

// connecting to mongodb
mongoose
  .connect("mongodb://127.0.0.1:27017/userdb")
  .then(async () => {
    console.log("connected to mongodb-successfully");

    // Initialize default admin account
    await initializeAdmin();
  })
  .catch((err) => {
    console.log(err);
  });

//middleware
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// 🔐 Initialize default admin - Ek hi baar run hoga
const initializeAdmin = async () => {
  try {
    const adminEmail = "admin@system.com";
    const adminPassword = "admin@123";
    const adminName = "System Admin";

    // Check if admin already exists
    const existingAdmin = await UserLogin.findOne({ email: adminEmail });

    if (!existingAdmin) {
      const newAdmin = new UserLogin({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: "admin",
      });

      await newAdmin.save();
      console.log("✅ Default admin account created!");
      console.log("   📧 Email: " + adminEmail);
      console.log("   🔐 Password: " + adminPassword);
    } else {
      console.log("✅ Admin account already exists");
    }
  } catch (err) {
    console.log("Error initializing admin:", err.message);
  }
};

//routing
app.use("/api/user", userRouter);
app.use("/api/user", userlogin);

//connecting with the server
PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("connected to server on port no:" + PORT);
});

const express = require("express");
const { validateSignupData } = require("../utils/validation");
const authRouter = express.Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("../middlewares/auth");

authRouter.post("/signup", async (req, res) => {
  try {
    // validate the data
    validateSignupData(req);

    const { userName, password } = req.body;

    console.log(userName, password);

    // encrypt the password
    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
      userName,
      password: passwordHash,
    });

    await user.save();
    res.status(201).json({
      success: true,
      message: "User Added Successfully!",
      user: { id: user._id, userName: user.userName },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "something went wrong",
      error: error.message,
    });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { userName, password } = req.body;

    const user = await User.findOne({ userName: userName });

    if (!user) {
      throw new Error("Invalid Credentials");
    }

    const isPasswordValid = await user.validatePassword(password);

    if (isPasswordValid) {
      const token = await user.getJWT();

      // add the token to cookie and send response to the user
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });

      res.status(200).json({
        message: "login Successful",
        user,
      });
    } else {
      throw new Error("Invalid Credentials");
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "something went wrong",
      error: error.message,
    });
  }
});

module.exports = authRouter;

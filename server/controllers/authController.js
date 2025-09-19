const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userMiddleware = require("../middleware/user-middleware");

const Register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const checkEmail = await User.findOne({ email });
    if (checkEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      email,
      password: hashPassword,
    });
    res.status(201).json({ message: newUser });
  } catch (error) {
    next(error);
  }
};

const Login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const loginUser = await User.findOne({ email });

    if (!loginUser) {
      return res.status(400).json({ message: "User not found" });
    }

    const checkPassword = await bcrypt.compare(password, loginUser.password);
    if (!checkPassword) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const payload = {
      id: loginUser._id,
      name: loginUser.name,
      email: loginUser.email,
    };

    const token = jwt.sign(payload, process.env.JWT_TOKEN, { expiresIn: "1h" });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: loginUser._id,
        name: loginUser.name,
        email: loginUser.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

const user = async (req, res, next) => {
  try {
    const user = req.user;
    console.log("Authenticated user:", user);
    res.status(200).json({ user });
  } catch (error) {}
};

module.exports = { Register, Login, user };

const express = require("express");
const Users = require("../models/user");
const jwt = require("jsonwebtoken");
const userMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Error in user middleware:", error);
    res.status(401).json({ message: "Unauthorized" });
  }
};
module.exports = userMiddleware;

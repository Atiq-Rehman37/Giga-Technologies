const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const userMiddleware = require("../middleware/user-middleware");
const validate = require("../middleware/auth-middleware");
const {
  registerSchema,
  loginSchema,
} = require("../validators/auth-validation");

router.post("/signup", validate(registerSchema), authController.Register);
router.post("/login", validate(loginSchema), authController.Login);
router.get("/user", userMiddleware, authController.user);

module.exports = router;

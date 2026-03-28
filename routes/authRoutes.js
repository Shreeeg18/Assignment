const router = require("express").Router();
const { register, login } = require("../controllers/authController");
const { body, validationResult } = require("express-validator");

// validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Register route with validation
router.post(
  "/register",
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  validate,
  register
);

// Login route with validation
router.post(
  "/login",
  body("email").isEmail(),
  body("password").notEmpty(),
  validate,
  login
);

module.exports = router;
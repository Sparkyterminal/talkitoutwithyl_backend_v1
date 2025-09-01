require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");

const User = require("../models/User");

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_VALIDITY = process.env.TOKEN_VALIDITY || "1h";

// Register Admin
exports.registerAdmin = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Invalid input", errors: errors.array() });
  }

  const { first_name, last_name, email_id, password } = req.body;

  try {
    const existing = await User.findOne({ "email_data.email_id": email_id.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = new User({
      first_name,
      last_name,
      email_data: { email_id: email_id.toLowerCase(), is_validated: true },
      password: hashedPassword,
      role: "ADMIN",
    });

    const savedUser = await user.save();
    res.status(201).json({ message: "Admin registered", id: savedUser.id });
  } catch (error) {
    res.status(500).json({ message: "Error creating admin", error });
  }
};

// Admin Login
exports.loginAdmin = async (req, res) => {
  const { email_id, password } = req.body;

  console.log(email_id, password);
  try {
    const user = await User.findOne({ "email_data.email_id": email_id.toLowerCase() });
    if (!user) return res.status(404).json({ message: "Admin not found" });

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ uid: user.id, role: user.role }, JWT_SECRET, { expiresIn: TOKEN_VALIDITY });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: `${user.first_name} ${user.last_name}`,
        email_id: user.email_data.email_id,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

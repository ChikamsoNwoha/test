const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const session = require("express-session");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
app.use(bodyParser.json());
app.use(express.static("public")); // serve your html, css, js

// --- Session setup ---
app.use(session({
  secret: "yoursecretkey", // change to something strong
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // true only if https
}));

// --- Database connection ---
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // blank in your case
  database: "yourdbname"
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ Connected to MySQL");
});

// --- Signup route ---
app.post("/signup", async (req, res) => {
  const { username, fullname, email, phone, password, offer_services, state, lga, postal_code } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `INSERT INTO users (username, fullname, email, phone, password, offer_services, state, lga, postal_code) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(sql, [username, fullname, email, phone, hashedPassword, offer_services, state, lga, postal_code], (err) => {
      if (err) return res.status(500).json({ message: "Database error" });
      res.json({ message: "Signup successful!" });
    });

  } catch (err) {
    res.status(500).json({ message: "Error during signup" });
  }
});

import bcrypt from "bcrypt";

// LOGIN route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  // Find user in DB
  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err) {
      console.error("DB error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = results[0];

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Store session
    req.session.userId = user.id;

    res.json({ message: "Login successful!" });
  });
});


// --- Protected route example ---
app.get("/app", (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  res.sendFile(__dirname + "/public/app.html");
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});

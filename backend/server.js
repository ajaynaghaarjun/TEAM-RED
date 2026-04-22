const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const fs = require("fs");

const Member = require("./models/Member");

const app = express();
const PORT = 5000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Ensure uploads folder exists ────────────────────────────
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// ─── Serve uploaded images statically ────────────────────────
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ─── Multer config ────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed."));
    }
  },
});

// ─── MongoDB Connection ───────────────────────────────────────
mongoose
  .connect("mongodb://127.0.0.1:27017/studentteamdb")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ─── Routes ───────────────────────────────────────────────────

// POST /members — Add a new member
app.post("/members", upload.single("image"), async (req, res) => {
  try {
    const { name, role, email, contact, department, bio, studentId, year } = req.body;

    if (!name || !role || !email) {
      return res.status(400).json({ message: "Name, Role, and Email are required." });
    }

    const imagePath = req.file ? req.file.filename : "";

    const newMember = new Member({
      name,
      role,
      email,
      contact,
      department,
      bio,
      studentId,
      year,
      image: imagePath,
    });

    await newMember.save();
    res.status(201).json({ message: "Member added successfully.", member: newMember });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error. Could not add member." });
  }
});

// GET /members — Get all members
app.get("/members", async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.status(200).json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error. Could not fetch members." });
  }
});

// GET /members/:id — Get a single member by ID
app.get("/members/:id", async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: "Member not found." });
    }
    res.status(200).json(member);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error. Could not fetch member." });
  }
});

// ─── Start Server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

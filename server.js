const dns = require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.error("❌ MongoDB Connection Failed:");
    console.error(error.message);
  });

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  branch: {
    type: String,
    required: true,
  },

  year: {
    type: Number,
    required: true,
  },
});

const Student = mongoose.model("Student", studentSchema);
// Temporary student storage

// Middleware
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// POST - Add student
app.post("/api/students", async (req, res) => {
  try {
    const student = await Student.create({
      name: req.body.name,
      branch: req.body.branch,
      year: req.body.year,
    });

    console.log("Student saved to MongoDB:");
    console.log(student);

    res.status(201).json({
      message: "Student added successfully!",
      student: student,
    });
  } catch (error) {
    console.error("Error saving student:");
    console.error(error.message);

    res.status(500).json({
      message: "Failed to save student.",
    });
  }
});

// GET - Get all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();

    res.json(students);
  } catch (error) {
    console.error("Error fetching students:");
    console.error(error.message);

    res.status(500).json({
      message: "Failed to fetch students.",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

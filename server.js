const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/goaldb")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Server working");
});

// Goal Schema
const goalSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: String
});

const Goal = mongoose.model("Goal", goalSchema);


// ==========================
// CREATE Goal (POST)
// ==========================
app.post("/api/goals", async (req, res) => {
  try {
    const goal = new Goal(req.body);
    await goal.save();
    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ==========================
// READ Goals (GET)
// ==========================
app.get("/api/goals", async (req, res) => {
  try {
    const goals = await Goal.find();
    res.json(goals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ==========================
// UPDATE Goal (PUT)
// ==========================
app.put("/api/goals/:id", async (req, res) => {
  try {
    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedGoal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ==========================
// DELETE Goal
// ==========================
app.delete("/api/goals/:id", async (req, res) => {
  try {
    await Goal.findByIdAndDelete(req.params.id);
    res.json({ message: "Goal deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Server start
app.listen(8000, () => {
  console.log("Server running on port 8000");
});
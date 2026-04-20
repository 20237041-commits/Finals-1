const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb+srv://20237041_db_user:3rqa9ylrGdoWrgLx@cluster0.vmfoxeo.mongodb.net/Testing?retryWrites=true&w=majority")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB error:", err));


const feedbackSchema = new mongoose.Schema({
  studentName: String,
  course: String,
  rating: Number,
  comments: String,
});

const Feedback = mongoose.model("Feedback", feedbackSchema);


app.post("/feedback", async (req, res) => {
  try {
    const { studentName, course, rating, comments } = req.body;

    const newFeedback = new Feedback({ studentName, course, rating, comments });
    await newFeedback.save();

    res.status(201).json({ message: "Feedback submitted successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again." });
  }
});


app.listen(5000, () => console.log("Server running on http://localhost:5000"));



/*const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://jinkazumi12_db_user:DrPXHcr9MozYZl19@cluster0.nssrd8e.mongodb.net/feedbackDB");

const feedbackSchema = new mongoose.Schema({
  studentName: String,
  course: String,
  rating: Number,
  comments: String,
});

const Feedback = mongoose.model("Feedback", feedbackSchema);

app.post("/feedback", async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();
    res.json({ message: "Feedback submitted successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

app.listen(5000, () => console.log("Server running on port 5000")); */
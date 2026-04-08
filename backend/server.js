const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Schema
const StudentSchema = new mongoose.Schema({
  studentId: String,
  name: String,
  email: String,
  course: String,
  phone: String,
  address: String,
  dob: String,
});

const Student = mongoose.model("Student", StudentSchema);

// CREATE
app.post("/create", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.send("Created");
  } catch (err) {
    res.status(500).send(err);
  }
});

// READ ALL
app.get("/read", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// SEARCH BY ID
app.get("/read/:id", async (req, res) => {
  const data = await Student.findOne({ studentId: req.params.id });
  res.json(data);
});

// UPDATE
app.put("/update/:id", async (req, res) => {
  await Student.findOneAndUpdate({ studentId: req.params.id }, req.body);
  res.send("Updated");
});

// DELETE
app.delete("/delete/:id", async (req, res) => {
  await Student.findOneAndDelete({ studentId: req.params.id });
  res.send("Deleted");
});

// LOGIN (simple static)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    res.json("Success");
  } else {
    res.json("Fail");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));

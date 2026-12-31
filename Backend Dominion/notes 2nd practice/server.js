import express from "express";
import mongoose from "mongoose";
import noteModel from "./models/notes.model.js";
import morgan from "morgan";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

//! connect to database
async function connectToDb() {
  await mongoose.connect("mongodb://localhost:27017/2ndNotes");

  console.log("mongoDb connected successfully");
}

//? console the DB or check connection of DB
connectToDb();

//! post method
app.post("/api/notes", async (req, res) => {
  const { title, description } = req.body;

  await noteModel.create({ title, description });

  res.status(201).json({
    message: "Note created successfully",
  });
});

//! get method
app.get("/api/notes", async (req, res) => {
  const notes = await noteModel.find();

  res.status(200).json({
    message: "Notes fetched successfully",
    notes: notes,
  });
});

//! delete method
app.delete("/api/notes/:id", async (req, res) => {
  const { id } = req.params;

  await noteModel.findByIdAndDelete(id);

  res.status(200).json({
    message: "Note deleted successfully",
  });
});

//! update (patch) method
app.patch("/api/notes/:id", async (req, res) => {
  const { id } = req.params;

  const { description } = req.body;

  await noteModel.findByIdAndUpdate(id, { description });

  res.status(200).json({
    message: "Note update successfully",
  });
});

//! server
app.listen(3000, () => {
  console.log("server is running on port 3000");
});

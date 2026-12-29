import express from "express";

const app = express();

/*
 * * Notes creation
 * * Show all notes
 * * Delete a note
 * * Update a note
 */

/*
 * notes = {
 *   title : "note title",
 *   description : "note description"
 * }
 */

const notes = [];

app.use(express.json());

/*
 * /api/notes = {title description}
 */

//! post method
app.post("/api/notes", (req, res) => {
  const data = req.body;
  notes.push(data);

  res.status(201).json({
    message: "Note created successfully",
    note: data,
  });
});

//! get method
app.get("/api/notes", (req, res) => {
  res.status(200).json({
    message: "notes fetch successfully",
    notes: notes,
  });
});

/*
 *DELETE /api/notes/0
 *DELETE /api/notes/1
 *DELETE /api/notes/2
 *DELETE /api/notes/3
 *DELETE /api/notes/4
 */
//! delete method
app.delete("/api/notes/:index", (req, res) => {
  const index = req.params.index;

  notes.splice(index, 1);
  res.status(200).json({
    message: "note deleted successfully",
  });
});

//! update method
app.patch("/api/notes/:index", (req, res) => {
  const index = req.params.index;
  const { description } = req.body;

  notes[index].description = description;

  res.status(200).json({
    message: "note update successfully",
    note: notes[index],
  });
});

//! server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

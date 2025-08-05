const express = require('express');
const router = express.Router();
const fetchUser = require('../middleware/fetchUser');
const Note = require('../models/Note');

// Route 1: Get All the Notes using: GET "/api/notes/fetchallnotes".
// Backend: routes/notes.js

// Fetch all notes for a user
router.get('/fetchallnotes', fetchUser, async (req, res) => {
    try {
      const notes = await Note.find({ user: req.user.id });
      res.json(notes);
    } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal Server Error");
    }
  });
  

// Route 2: Add a new Note using: POST "/api/notes/addnote".
// POST request to add a note
router.post('/addnote', fetchUser, async (req, res) => {
  try {
      const { title, description, tag } = req.body;

      // Create a new note
      const note = new Note({
          title,
          description,
          tag,
          user: req.user.id  // Assuming you're associating notes with users
      });
      const savedNote = await note.save();

      res.json(savedNote);
  } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal Server Error");
  }
});


// Route 3: Delete an existing Note using: DELETE "/api/notes/deletenote/:id".
router.delete('/deletenote/:id', fetchUser, async (req, res) => {
    try {
      let note = await Note.findById(req.params.id);
      if (!note) {
        return res.status(404).send("Note not found");
      }
  
      // Allow deletion only if the user owns this note
      if (note.user.toString() !== req.user.id) {
        return res.status(401).send("Not authorized");
      }
  
      await Note.findByIdAndDelete(req.params.id);
      res.json({ Success: "Note has been deleted" });
    } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal Server Error");
    }
  });
  

// Route 4: Update an existing Note using: PUT "/api/notes/updatenote/:id".
router.put('/updatenote/:id', fetchUser, async (req, res) => {
    const { title, description, tag } = req.body;
    try {
      let note = await Note.findById(req.params.id);
      if (!note) {
        return res.status(404).send("Note not found");
      }
  
      // Allow update only if the user owns this note
      if (note.user.toString() !== req.user.id) {
        return res.status(401).send("Not authorized");
      }
  
      const newNote = {};
      if (title) { newNote.title = title; }
      if (description) { newNote.description = description; }
      if (tag) { newNote.tag = tag; }
  
      note = await Note.findByIdAndUpdate(req.params.id, { $set: newNote }, { new: true });
      res.json(note);
    } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal Server Error");
    }
  });
  

module.exports = router;

import React, { useState, useContext } from 'react';
import NoteContext from '../Context/notes/NoteContext';

const AddNote = (props) => {
  const context = useContext(NoteContext);
  const { addNote } = context;

  const [note, setNote] = useState({ title: "", description: "", tag: "" });

  const handleClick = (e) => {
    e.preventDefault();
    addNote(note.title, note.description, note.tag);
    setNote({ title: "", description: "", tag: "" });  // Clear input fields after adding note
    props.showAlert(" Added Successfully", "success");
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <div className="container my-3">
      <h2>Add a Note</h2>
      <form>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title* (Minimum 5 characters)</label>
          <input type="text" className="form-control" id="title" name="title" value={note.title} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description* (Minimum 5 characters)</label>
          <input type="text" className="form-control" id="description" name="description" value={note.description} onChange={onChange} required/>
        </div>
        <div className="mb-3">
          <label htmlFor="tag" className="form-label">Tag(Optional)</label>
          <input type="text" className="form-control" id="tag" name="tag" value={note.tag} onChange={onChange} />
        </div>
        <button disabled={note.description.length<5 || note.title.length<5} type="submit" className="btn btn-primary" onClick={handleClick}>Add Note</button>
      </form>
    </div>
  );
};

export default AddNote;

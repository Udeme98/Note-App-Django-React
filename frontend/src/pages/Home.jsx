import React, { useState, useEffect } from "react";
import api from "../api/axios";
import NoteCard from "../components/NoteCard";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // This runs every time the Home component mounts
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await api.get("notes/");
      setNotes(response.data);
    } catch (err) {
      console.error("Failed to fetch notes", err);
    }
  };

  const addNote = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("notes/", { title, body: content });
      setNotes([response.data, ...notes]);
      setTitle("");
      setContent("");
    } catch (err) {
      console.error("Error adding note", err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await api.delete(`notes/${id}/`);
      setNotes(notes.filter((note) => note.id !== id));
    } catch (err) {
      console.error("Error deleting note", err);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>
          NotePad<span>.ai</span>
        </h1>
      </header>

      <form onSubmit={addNote} className="note-form">
        <input
          placeholder="Note Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Write your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button type="submit">Save Note</button>
      </form>

      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} onDelete={deleteNote} />
        ))}
      </div>
    </div>
  );
};

export default Home;

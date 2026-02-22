import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Trash2, Save, ArrowLeft } from "lucide-react";

const NoteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState({ title: "", body: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    api.get(`notes/${id}/`).then((res) => setNote(res.data));
  }, [id]);

  const handleUpdate = async () => {
    try {
      await api.put(`notes/${id}/`, note);
      //   alert("Note updated successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`notes/${id}/`);
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="detail-container">
      <button onClick={() => navigate("/")} className="back-btn">
        <ArrowLeft size={18} /> Back
      </button>

      <div className="edit-card">
        <input
          className="edit-title"
          value={note.title}
          onChange={(e) => setNote({ ...note, title: e.target.value })}
        />
        <textarea
          className="edit-body"
          value={note.body}
          onChange={(e) => setNote({ ...note, body: e.target.value })}
        />
        <div className="action-bar">
          <button onClick={handleUpdate} className="save-btn">
            <Save size={18} /> Save Changes
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="delete-btn-outline"
          >
            <Trash2 size={18} /> Delete Note
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete Note?</h3>
            <p>
              Are you sure you want to remove this note? This action cannot be
              undone.
            </p>
            <div className="modal-actions">
              <button
                onClick={() => setIsModalOpen(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
              <button onClick={handleDelete} className="confirm-btn">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteDetail;

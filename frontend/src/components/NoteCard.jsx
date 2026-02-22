import { Trash2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const NoteCard = ({ note, onDelete }) => {
  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(note.id);
  };

  return (
    <Link to={`/note/${note.id}`} className="note-card-link">
      <div className="note-card">
        <div className="note-header">
          <h3>{note.title}</h3>
          <button onClick={handleDelete} className="delete-btn">
            <Trash2 size={18} />
          </button>
        </div>
        <p>
          {note.body.length > 20
            ? note.body.substring(0, 50) + "..."
            : note.body}
        </p>
        <div className="note-footer">
          <Calendar size={14} />
          <span>{new Date(note.created_at).toLocaleDateString()}</span>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;

// import { Link } from "react-router-dom";
// import { Calendar } from "lucide-react";

// const NoteCard = ({ note }) => {
//   return (
//     <Link to={`/note/${note.id}`} className="note-card-link">
//       <div className="note-card">
//         <h3>{note.title}</h3>
//         <p>{note.body.substring(0, 100)}...</p>
//         <div className="note-footer">
//           <Calendar size={14} />
//           <span>{new Date(note.created_at).toLocaleDateString()}</span>
//         </div>
//       </div>
//     </Link>
//   );
// };

// export default NoteCard;

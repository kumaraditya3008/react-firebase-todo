import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./edit.css"; 

export default function Edit({ onEdit, tasks }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [editTask, seteditTask] = useState("");
  const todo = location.state;

  useEffect(() => {
    seteditTask(todo);
  }, [todo]);

  const handleEdit = (e) => {
    e.preventDefault();
    if (editTask.trim() === "") return;
    onEdit(id, { text: editTask });
    navigate("/");
    seteditTask("");
  };

  return (
    <div className="edit-container">
      <form onSubmit={handleEdit} className="edit-form">
        <div>
          <h2 className="edit-title">EDIT TASK</h2>
          <input
            className="edit-input"
            value={editTask}
            placeholder="Enter your task"
            onChange={(e) => seteditTask(e.target.value)}
          />
          <button className="edit-btn" type="submit">
            Edit Task
          </button>
        </div>
      </form>
    </div>
  );
}

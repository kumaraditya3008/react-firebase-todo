import { useNavigate } from "react-router-dom";
import "./list.css";  

export default function List({ listTasks, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = (id) => {
    onDelete(id);
  };

  return (
    <div className="list-container">
      <div className="list-header">
        <h1>TODO LIST</h1>
        <button className="add-btn" onClick={() => navigate("/add")}>
          Add Task
        </button>
      </div>

      {listTasks.length === 0 ? (
        <p>No tasks yet, Add One !!</p>
      ) : (
        <ul className="todo-list">
          {listTasks.map((t) => (
            <li key={t.id} className="todo-item">
              <span className="todo-text">{t.text}</span>
              <div>
                <button
                  className="edit-btn"
                  onClick={() => navigate(`/edit/${t.id}`, { state: t.text })}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(t.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

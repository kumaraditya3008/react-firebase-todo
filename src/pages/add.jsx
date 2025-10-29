import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./add.css"; 

export default function Add({ onAdd }) {
  const [addForm, setaddForm] = useState("");
  const navigate = useNavigate();

  const handleadd = (e) => {
    e.preventDefault();
    if (addForm.trim() === "") return;
    onAdd({ text: addForm });
    setaddForm("");
    navigate("/");
  };

  return (
    <div className="add-container">
      <form onSubmit={handleadd} className="add-form">
        <div>
          <h2 className="add-title">ADD TASK</h2>
          <input
            className="add-input"
            value={addForm}
            placeholder="Enter your task"
            onChange={(e) => setaddForm(e.target.value)}
          />
          <button className="add-btn" type="submit">Add Task</button>
        </div>
      </form>
    </div>
  );
}

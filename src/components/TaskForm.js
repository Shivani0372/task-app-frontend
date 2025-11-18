import React, { useState } from "react";
import axios from "axios";

const TaskForm = ({ fetchTasks }) => {
  const [task, setTask] = useState({
    title: "",
    description: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/tasks", task);
    setTask({ title: "", description: "" });
    fetchTasks();
  };

  return (
    <form className="card p-3 mb-3" onSubmit={handleSubmit}>
      <h4>Add Task</h4>

      <input
        className="form-control mb-2"
        placeholder="Task Title"
        value={task.title}
        onChange={(e) => setTask({ ...task, title: e.target.value })}
        required
      />

      <textarea
        className="form-control mb-2"
        placeholder="Description"
        value={task.description}
        onChange={(e) => setTask({ ...task, description: e.target.value })}
      ></textarea>

      <button className="btn btn-primary">Add</button>
    </form>
  );
};

export default TaskForm;

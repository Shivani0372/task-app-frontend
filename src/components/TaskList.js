import React from "react";
import axios from "axios";

const TaskList = ({ tasks, fetchTasks }) => {
  const updateStatus = async (task) => {
    await axios.put(`http://localhost:5000/api/tasks/${task._id}`, {
      completed: !task.completed
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
  };

  return (
    <ul className="list-group">
      {tasks.map((task) => (
        <li
          key={task._id}
          className="list-group-item d-flex justify-content-between"
        >
          <div>
            <h5 style={{ textDecoration: task.completed ? "line-through" : "" }}>
              {task.title}
            </h5>
            <p>{task.description}</p>
          </div>

          <div>
            <button
              className="btn btn-success btn-sm me-2"
              onClick={() => updateStatus(task)}
            >
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => deleteTask(task._id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;

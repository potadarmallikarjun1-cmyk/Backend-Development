import React, { useState } from "react";
import "./App.css";
import "./index.css";

const App = () => {
  const [tasks, setTasks] = useState("");
  const [array, setArray] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const handleChange = (e) => {
    setTasks(e.target.value);
  };

  const getTime = () => {
    return new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (tasks.trim() === "") return;

    if (editIndex !== null) {
      setArray((prev) =>
        prev.map((item, id) =>
          id === editIndex ? { ...item, text: tasks } : item
        )
      );
      setEditIndex(null);
    } else {
      setArray((prev) => [
        ...prev,
        {
          text: tasks,
          completed: false,
          createdAt: getTime(),
          completedAt: null,
        },
      ]);
    }

    setTasks("");
  };

  const handleEdit = (id) => {
    setTasks(array[id].text);
    setEditIndex(id);
  };

  const handleDelete = (id) => {
    setArray((prev) => prev.filter((_, index) => index !== id));
  };

  const handleToggle = (id) => {
    setArray((prev) =>
      prev.map((item, index) =>
        index === id
          ? {
              ...item,
              completed: !item.completed,
              completedAt: !item.completed ? getTime() : null,
            }
          : item
      )
    );
  };

  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = array.slice(indexOfFirstTask, indexOfLastTask);

  const totalPages = Math.ceil(array.length / tasksPerPage);

  return (
    <div className="Container">
      <h1>Todo App</h1>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter tasks..."
          value={tasks}
          onChange={handleChange}
        />
        <button type="submit">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      {/* Task List */}
      <ul>
        {currentTasks.length === 0 ? (
          <p style={{ textAlign: "center", color: "gray" }}>
            No tasks on this page...
          </p>
        ) : (
          currentTasks.map((item, id) => {
            const realIndex = indexOfFirstTask + id; // important

            return (
              <li key={realIndex}>
                <div className="task-row">
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => handleToggle(realIndex)}
                    />

                    <span
                      className="task-text"
                      style={{
                        textDecoration: item.completed
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {item.text}
                    </span>
                  </div>

                  <div>
                    <button onClick={() => handleEdit(realIndex)}>Edit</button>
                    <button onClick={() => handleDelete(realIndex)}>
                      Delete
                    </button>
                  </div>
                </div>

                <div className="time">
                  Created: {item.createdAt}
                  {item.completed && (
                    <div>Completed: {item.completedAt}</div>
                  )}
                </div>
              </li>
            );
          })
        )}
      </ul>

      <div style={{ marginTop: "15px", textAlign: "center" }}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
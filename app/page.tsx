"use client";
import { useState } from "react";
import "./index.css";
export default function Home() {
  const [tasks, setTasks] = useState<
    { id: number; text: string; completed: boolean }[]
  >([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });
  const completedCount = tasks.filter((task) => task.completed).length;
  return (
    <div className="container">
      <div className="box">
        <h2>To-Do list</h2>
        <div className="inputRow">
          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>
        {/* Filter Tabs */}
        <div className="tabs">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "active" ? "active" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
        {/* Tasks */}
        <div className="tasks">
          {filteredTasks.length === 0 ? (
            <p>No tasks yet. Add one above!</p>
          ) : (
            filteredTasks.map((task) => (
              <div key={task.id} className="task">
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className={task.completed ? "done" : ""}>
                    {task.text}
                  </span>
                </label>
                <button className="delete" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
        {/* Footer */}
        {tasks.length > 0 && (
          <div className="footer">
            <small>
              {completedCount} of {tasks.length} tasks completed
            </small>
            {completedCount > 0 && (
              <button className="clear" onClick={clearCompleted}>
                Clear completed
              </button>
            )}
          </div>
        )}
        <small>Powered by Pinecone academy</small>
      </div>
    </div>
  );
}

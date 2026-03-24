import { useState } from "react";
import "./TodoList.css";

export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Design the UI layout", completed: true },
    { id: 2, text: "Build React components", completed: false },
    { id: 3, text: "Write unit tests", completed: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([...todos, { id: Date.now(), text: trimmed, completed: false }]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "done") return t.completed;
    return true;
  });

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div className="todo-wrapper">
      <div className="todo-header">
        <p className="todo-label">Daily Planner</p>
        <h1 className="todo-title">My Tasks</h1>
      </div>

      <div className="todo-input-row">
        <input
          className="todo-input"
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button className="todo-add-btn" onClick={addTodo}>+</button>
      </div>

      <div className="todo-filters">
        {["all", "active", "done"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {filtered.length === 0 ? (
          <li className="todo-empty">No tasks here</li>
        ) : (
          filtered.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
              <div
                className={`todo-checkbox ${todo.completed ? "checked" : ""}`}
                onClick={() => toggleTodo(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
              <button className="todo-delete-btn" onClick={() => deleteTodo(todo.id)}>×</button>
            </li>
          ))
        )}
      </ul>

      <div className="todo-footer">
        <p className="todo-count">
          <span>{remaining}</span> task{remaining !== 1 ? "s" : ""} remaining
        </p>
        {todos.some((t) => t.completed) && (
          <button className="clear-btn" onClick={clearCompleted}>
            Clear done
          </button>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

async function getErrorMessage(response, fallback) {
  try {
    const data = await response.json();
    return data.message || fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [validationError, setValidationError] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error(await getErrorMessage(response, "Unable to load tasks"));
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid task data received from server");
      }

      setTasks(data);
      setError("");
      return true;
    } catch (err) {
      setError(err.message || "Unable to connect to the server");
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setStatus("Pending");
    setEditingId(null);
    setValidationError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setValidationError("");

    if (!title.trim()) {
      setValidationError("Please enter a valid task title.");
      return;
    }

    if (submitting) return;

    setSubmitting(true);

    try {
      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: title.trim(),
            description,
            status
          })
        }
      );

      if (!response.ok) {
        throw new Error(
          await getErrorMessage(response, "Unable to save task")
        );
      }

      const wasEditing = Boolean(editingId);
      resetForm();
      setSuccess(wasEditing ? "Task updated successfully!" : "Task added successfully!");
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (task) => {
    setTitle(task.title || "");
    setDescription(task.description || "");
    setStatus(task.status || "Pending");
    setEditingId(task._id);
    setError("");
    setSuccess("");
    setValidationError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    setError("");
    setSuccess("");
    setDeletingId(id);

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error(
          await getErrorMessage(response, "Unable to delete task")
        );
      }

      if (editingId === id) {
        resetForm();
      }

      setSuccess("Task deleted successfully!");
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const normalizedSearch = search.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const searchableText = [
      task.title,
      task.description,
      task.status
    ]
      .filter((value) => typeof value === "string")
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedSearch);
  });

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>TaskFlow</h1>
          <p>Organize your work. Achieve your goals.</p>
        </div>
        <span className="brand">✓ Stay productive</span>
      </header>

      <main className="container">
        <section className="stats" aria-label="Task statistics">
          <div className="stat-card">
            <span>Total Tasks</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <strong>{pending}</strong>
          </div>
          <div className="stat-card">
            <span>In Progress</span>
            <strong>{inProgress}</strong>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <strong>{completed}</strong>
          </div>
        </section>

        <section className="panel">
          <h2>{editingId ? "Edit Task" : "Create a New Task"}</h2>

          <form onSubmit={handleSubmit}>
            <label htmlFor="task-title">Task Title</label>
            <input
              id="task-title"
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setValidationError("");
              }}
              required
              maxLength={100}
            />

            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              placeholder="Task description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={1000}
            />

            <label htmlFor="task-status">Task Status</label>
            <select
              id="task-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            {validationError && (
              <p className="error" role="alert">{validationError}</p>
            )}

            <div className="form-actions">
              <button type="submit" disabled={submitting}>
                {submitting
                  ? "Saving..."
                  : editingId
                    ? "Update Task"
                    : "Add Task"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel"
                  onClick={resetForm}
                  disabled={submitting}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="task-section">
          <div className="task-heading">
            <h2>Your Tasks</h2>
            <label htmlFor="task-search" className="sr-only">
              Search tasks
            </label>
            <input
              id="task-search"
              type="search"
              placeholder="Search title, description or status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {error && (
            <div className="error" role="alert">
              <p>{error}</p>
              <button type="button" onClick={fetchTasks}>
                Retry
              </button>
            </div>
          )}

          {success && (
            <p className="success" role="status">{success}</p>
          )}

          {loading ? (
            <p role="status">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty">
              {normalizedSearch
                ? "No tasks match your search."
                : "No tasks yet. Add your first task!"}
            </p>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article className="task-card" key={task._id}>
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <span
                      className={`status ${(task.status || "Pending")
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {task.status}
                    </span>
                  </div>

                  <div className="task-actions">
                    <button
                      type="button"
                      onClick={() => handleEdit(task)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="delete"
                      onClick={() => handleDelete(task._id)}
                      disabled={deletingId === task._id}
                    >
                      {deletingId === task._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>TaskFlow © 2026 | Built with MERN Stack</footer>
    </div>
  );
}

export default App;

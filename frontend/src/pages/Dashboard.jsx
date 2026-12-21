
import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const showNotice = (message) => {
    setNotice(message);
    setError("");
  };

  const getTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await API.get("/tasks");

      const data = response.data;
      const taskList = Array.isArray(data)
        ? data
        : data.tasks || data.data || [];

      setTasks(taskList);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate || null,
    };

    setSaving(true);

    try {
      if (editingId) {
        await API.put(`/tasks/${editingId}`, taskData);
        showNotice("Task updated successfully.");
      } else {
        await API.post("/tasks", taskData);
        showNotice("Task created successfully.");
      }

      resetForm();
      await getTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save the task."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title || "");
    setDescription(task.description || "");
    setDueDate(
      task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
    );

    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggle = async (task) => {
    setError("");
    setNotice("");

    try {
      await API.patch(`/tasks/${task._id}`, {
        isCompleted: !task.isCompleted,
      });

      showNotice("Task status updated.");
      await getTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update task status."
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    setError("");
    setNotice("");

    try {
      await API.delete(`/tasks/${id}`);
      showNotice("Task deleted successfully.");
      await getTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task."
      );
    }
  };

  return (
    <main className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>My Task Dashboard</h1>
          <p>Welcome, {user?.name || "User"}!</p>
        </div>

        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </header>

      {error && <div className="error-message">{error}</div>}
      {notice && <div className="success-message">{notice}</div>}

      <section className="task-form-card">
        <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="task-title">Task Title</label>
          <input
            id="task-title"
            type="text"
            maxLength={100}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            required
          />

          <label htmlFor="task-description">Description</label>
          <textarea
            id="task-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description"
            rows={3}
          />

          <label htmlFor="task-date">Due Date</label>
          <input
            id="task-date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Task"
                  : "Add Task"}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="task-list-section">
        <h2>Your Tasks ({tasks.length})</h2>

        {loading ? (
          <div className="loading-skeleton">
            Loading your tasks...
          </div>
        ) : tasks.length === 0 ? (
          <p className="empty-message">
            No tasks yet. Create your first task above.
          </p>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <article className="task-card" key={task._id}>
                <div className="task-details">
                  <h3 className={task.isCompleted ? "completed" : ""}>
                    {task.title}
                  </h3>

                  <p>{task.description || "No description"}</p>

                  <small>
                    Due:{" "}
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "No due date"}
                  </small>

                  <span className="task-status">
                    {task.isCompleted ? "Completed" : "Pending"}
                  </span>
                </div>

                <div className="task-actions">
                  <button onClick={() => handleToggle(task)}>
                    {task.isCompleted ? "Mark Pending" : "Complete"}
                  </button>

                  <button onClick={() => handleEdit(task)}>
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

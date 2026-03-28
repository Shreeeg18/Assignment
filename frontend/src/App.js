import { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/v1";

function App() {
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  // Register
  const register = async () => {
    try {
      await axios.post(`${API}/auth/register`, {
        name: "user",
        email,
        password,
      });
      alert("Registered successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  // Login
  const login = async () => {
    try {
      const res = await axios.post(`${API}/auth/login`, {
        email,
        password,
      });
      setToken(res.data.token);
      alert("Login successful");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  // Logout
  const logout = () => {
    setToken("");
    setTasks([]);
  };

  // Create Task
  const createTask = async () => {
    try {
      await axios.post(
        `${API}/tasks`,
        { title },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setTitle("");
      getTasks();
    } catch {
      alert("Error creating task");
    }
  };

  // Get Tasks
  const getTasks = async () => {
    try {
      const res = await axios.get(`${API}/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch {
      alert("Error fetching tasks");
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      getTasks();
    } catch {
      alert("Error deleting task");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Auth</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>
      <button onClick={logout}>Logout</button>

      <hr />

      <h2>Tasks</h2>

      <input
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={createTask}>Add</button>
      <button onClick={getTasks}>Load</button>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title}
            <button onClick={() => deleteTask(task._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://127.0.0.1:5000/users";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      await axios.put(`${API}/${editId}`, form);
    } else {
      await axios.post(API, form);
    }

    setForm({ name: "", email: "" });
    setEditId(null);
    fetchUsers();
  };

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email });
    setEditId(user.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      await axios.delete(`${API}/${id}`);
      fetchUsers();
    }
  };

  return (
    <div className="container">
      <h1>CRUD Application</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        <input
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        <button type="submit" className="add-btn">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {users.length === 0 ? (
        <p style={{ textAlign: "center" }}>No users found</p>
      ) : (
        users.map((u) => (
          <div className="user-card" key={u.id}>
            <div>
              <strong>{u.name}</strong>
              <br />
              <small>{u.email}</small>
            </div>

            <div>
              <button
                className="edit-btn"
                onClick={() => handleEdit(u)}
              >
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(u.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
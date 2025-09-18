// src/components/AddUser.js
import React, { useState } from "react";
import { addUser } from "../services/UserService";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./headers/AdminHeader";

function AddUser() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "ROLE_USER", // Default role
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addUser(user)
      .then(() => {
        setMessage("✅ User added successfully!");
        setTimeout(() => navigate("/users"), 1500); // Redirect after success
      })
      .catch((error) => {
        console.error("Error adding user:", error);
        setMessage("❌ Failed to add user.");
      });
  };

  return (
    <>
      <AdminHeader />
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div
          className="card shadow-lg p-4 border border-primary"
          style={{ width: "450px", borderRadius: "15px" }}
        >
          <h3 className="text-center mb-4">Add New User</h3>
          {message && <div className="alert alert-info">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter name"
                value={user.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter email"
                value={user.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter password"
                value={user.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Role</label>
              <select
                name="role"
                className="form-select"
                value={user.role}
                onChange={handleChange}
              >
                <option value="ROLE_USER">User</option>
                <option value="ROLE_ADMIN">Admin</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              ➕ Add User
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddUser;

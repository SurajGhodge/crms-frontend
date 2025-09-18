// src/components/EditUser.js
import React, { useEffect, useState } from "react";
import { getUserById, updateUser } from "../services/UserService";
import { useNavigate, useParams } from "react-router-dom";
import AdminHeader from "./headers/AdminHeader";

function EditUser() {
  const { id } = useParams(); // Get user ID from URL
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "ROLE_USER",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Fetch the existing user details
    getUserById(id)
      .then((response) => setUser(response.data))
      .catch((error) => {
        console.error("Error fetching user:", error);
        setMessage("❌ Failed to fetch user details.");
      });
  }, [id]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updateUser(id, user)
      .then(() => {
        setMessage("✅ User updated successfully!");
        setTimeout(() => navigate("/users"), 1500); // Redirect back to manage users
      })
      .catch((error) => {
        console.error("Error updating user:", error);
        setMessage("❌ Failed to update user.");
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
          <h3 className="text-center mb-4">Edit User</h3>
          {message && <div className="alert alert-info">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={user.name}
                onChange={handleChange}
                placeholder="Enter name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={user.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={user.password}
                onChange={handleChange}
                placeholder="Enter password"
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
              💾 Save Changes
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditUser;

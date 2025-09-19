import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function EditProfile() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // STEP 4: Get userId from localStorage and fetch details
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("User ID not found. Please log in again.");
      navigate("/login");
      return;
    }

    axios
      .get(`http://localhost:8080/api/users/${userId}`)
      .then((res) => setFormData(res.data))
      .catch((err) => {
        console.error("Error fetching user:", err);
        setMessage("Failed to load profile. Please try again.");
      });
  }, [navigate]);

  // Handle form field changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Update user profile
  const handleSubmit = (e) => {
    e.preventDefault();
    const userId = localStorage.getItem("userId"); // again retrieve here
    axios
      .put(`http://localhost:8080/api/users/${userId}`, formData)
      .then(() => {
        setMessage("Profile updated successfully!");
        setTimeout(() => navigate("/dashboard-user"), 1500);
      })
      .catch((err) => {
        console.error("Error updating profile:", err);
        setMessage("Failed to update profile. Try again.");
      });
  };

  return (
    <div className="container mt-5">
      <h2>Edit Profile</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit} className="card p-4 shadow-lg">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={formData.password || ""}
            onChange={handleChange}
            placeholder="Enter new password or leave blank"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Role</label>
          <input
            type="text"
            name="role"
            className="form-control"
            value={formData.role}
            onChange={handleChange}
            disabled // prevent editing role directly
          />
        </div>
        <button className="btn btn-primary">Save Changes</button>
      </form>
    </div>
  );
}

export default EditProfile;

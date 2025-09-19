import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "ROLE_USER"
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData);
      setMessage("Registered successfully!");
      setTimeout(() => navigate("/login"), 1500); // redirect to login
    } catch (error) {
      console.error("Error registering:", error);
      setMessage("Registration failed. Please try again.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4 border border-success"
        style={{ width: "450px", borderRadius: "15px" }}
      >
        <h3 className="text-center mb-4">Register</h3>
        {message && <div className="alert alert-info">{message}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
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
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Role</label>
            <select
  name="role"
  className="form-select"
  value={formData.role}
  onChange={handleChange}
>
  <option value="ROLE_USER">User</option>
  <option value="ROLE_ADMIN">Admin</option>
</select>
          </div>
          <button type="submit" className="btn btn-success w-100">
            Register
          </button>
           <div className="text-center"> <hr></hr>
              Return to the home page?
              <a href="/" className="text-decoration-none text-primary fw-bold">&nbsp;Home</a></div>
        </form>
      </div>
     
    </div>
  );
}

export default Register;

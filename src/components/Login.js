// src/components/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await login({ email, password });

      // ✅ Validate backend response
      if (!data || !data.token) {
        throw new Error("Server did not return a valid token");
      }

      // ✅ Save details for later use (header, filtering, etc.)
      localStorage.setItem("token", data.token);
      if (data.role) localStorage.setItem("role", data.role);
      if (data.name) localStorage.setItem("name", data.name);
      if (data.email) localStorage.setItem("email", data.email);

      // ✅ Decide where to navigate based on role
      if (data.role === "ROLE_ADMIN") {
        navigate("/dashboard-admin");
      } else if (data.role === "ROLE_USER") {
        navigate("/dashboard-user");
      } else {
        alert("Unknown role, please contact the administrator.");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed: " + err.message);
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div
          className="card shadow-lg p-4 border border-primary"
          style={{ width: "400px", borderRadius: "15px" }}
        >
          <form onSubmit={handleLogin}>
            <div className="mb-3 text-center text-primary">
              <h2>Login</h2>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                placeholder="Please enter email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Password</label>
              <input
                type="password"
                placeholder="Please enter password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-3 d-grid">
              <button className="btn btn-primary" type="submit">
                Login
              </button>
            </div>

            <hr />

            <p className="text-center">
              Don’t have an account?{" "}
              <a
                href="/register"
                className="text-decoration-none text-success fw-bold"
              >
                Register here
              </a>
              <br></br>
              <hr></hr>
        <div className="text-center"></div>              Return to the home page?
              <a href="/" className="text-decoration-none text-primary fw-bold">&nbsp;Home</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

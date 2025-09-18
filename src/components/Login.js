// src/components/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import { getRole } from "../services/authService";
const Login = () => {
  const [email, setEmail] = useState("");  
  const [password, setPassword] = useState(""); 
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    await login({ email, password });
    localStorage.setItem("email", email);
    const role = getRole();
    console.log(role)

    if (role === "ROLE_ADMIN") {
  navigate("/dashboard-admin");
} else if (role === "ROLE_USER") {
  navigate("/dashboard-user");
} else {
  alert("Unknown role, contact admin");
}
  } catch (error) {
    alert("Invalid credentials!");
  }
};

  return (
    <div className="container mt-5">
        <div  className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div  className="card shadow-lg p-4 border border-primary"
  style={{ width: "400px", borderRadius: "15px" }}>
     
      <form onSubmit={handleLogin}>
        <div className="mb-3 text-center text-primary"><h2>Login</h2></div> 
        <div className="mb-3">
          <label className="form-label fw-bold">Email</label>
          <input
            type="email"
            placeholder="Please enter email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)} // ✅ bind to state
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
            onChange={(e) => setPassword(e.target.value)} // ✅ bind to state
            required
          />
        </div>
        <div className="mb-3">
            <button className="btn btn-primary ml-2" type="submit">
          Login
        </button>
        </div>
         <hr />

          <p className="text-center">
            Don’t have an account?{" "}
            <a href="/register" className="text-decoration-none text-success fw-bold">
              Register here
            </a>
          </p>
      </form>
      </div>
      </div>
    </div>
  );
};

export default Login;

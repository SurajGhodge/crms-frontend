import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../services/authService";

function UserHeader() {
  const navigate = useNavigate();

  const name = localStorage.getItem("name");
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    logout(); // clear localStorage or token
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-primary">
      <div className="container-fluid">
        <Link className="navbar-brand text-white fw-bold" to="/dashboard-user">
          CRM User
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/leads">Leads</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/leads/add">Add Lead</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/customers/add">Add Customer</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/customers/all-customer">Customers</Link>
            </li>

            {/* ✅ User info */}
            <li className="nav-item d-flex align-items-center text-white me-3">
              <span className="navbar-text text-white">
                <strong>{name}</strong> ({email}) | Role: {role}
              </span>
            </li>

            <li className="nav-item">
              <button className="btn btn-outline-light ms-3" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default UserHeader;

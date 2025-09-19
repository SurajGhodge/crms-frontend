// src/components/headers/AdminHeader.js
import React from "react";
import { Link } from "react-router-dom";
import { logout, getRole } from "../../services/authService";

function AdminHeader() {
  const role = getRole(); // from authService
  const name = localStorage.getItem("name");
  const email = localStorage.getItem("email");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/dashboard-admin">
          CRM Admin
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard-admin">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/users">
                Manage Users
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/leads/view-admin">
                View Leads
              </Link>
            </li>

            {/* Display user details */}
            <li className="nav-item d-flex align-items-center">
              <span className="navbar-text text-white me-4">
                {name ? (
                  <>
                    <strong>{name}</strong> ({email}) – {role}
                  </>
                ) : (
                  <>Role: {role}</>
                )}
              </span>

              <button
                className="btn btn-outline-light"
                onClick={() => {
                  logout();
                  window.location.href = "/login";
                }}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default AdminHeader;

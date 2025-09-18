import React from "react";
import { Link } from "react-router-dom";
import { logout, getRole } from "../../services/authService";

function AdminHeader() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/dashboard-admin">CRM Admin</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard-admin">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/users">Manage Users</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/leads/view-admin">View Leads</Link>
            </li>
            <li className="nav-item d-flex align-items-center">
              <span className="navbar-text me-3">Role: {getRole()}</span>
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

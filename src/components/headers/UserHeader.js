import React from "react";
import { Link } from "react-router-dom";
import { logout, getRole } from "../../services/authService";

function UserHeader() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-primary">
      <div className="container-fluid">
        <Link className="navbar-brand text-white" to="/dashboard">CRM User</Link>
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
            <li className="nav-item">
              <button
                className="btn btn-outline-light ms-3"
                onClick={() => {
                  logout();
                  window.location.href = "/login";
                }}
              >
                Logout
              </button>
               <span className="navbar-text me-3">
            Role: {getRole()}
          </span>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default UserHeader;

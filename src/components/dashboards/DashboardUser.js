// src/components/dashboard/DashboardUser.js
import React from "react";
import UserHeader from "../headers/UserHeader";
import { Link } from "react-router-dom";

function DashboardUser() {
  const name = localStorage.getItem("name") || "User";
  const email = localStorage.getItem("email") || "your@email.com";
  const role = localStorage.getItem("role") || "ROLE_USER";

  return (
    <>
      <UserHeader />
      <div className="container mt-5">
        {/* Greeting Section */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">Welcome back, {name}!</h2>
          <p className="text-muted">
            {email} | <span className="badge bg-secondary">{role}</span>
          </p>
        </div>

        {/* Feature Cards */}
        <div className="row g-4">
          {/* Add Lead */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <i className="bi bi-person-plus display-4 text-primary mb-3"></i>
                <h5 className="card-title fw-bold">Add New Lead</h5>
                <p className="card-text text-muted">
                  Quickly add a new customer lead to grow your pipeline.
                </p>
                <Link to="/leads/add" className="btn btn-primary">
                  Add Lead
                </Link>
              </div>
            </div>
          </div>

          {/* View Leads */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <i className="bi bi-card-list display-4 text-success mb-3"></i>
                <h5 className="card-title fw-bold">View My Leads</h5>
                <p className="card-text text-muted">
                  Check the leads you’ve added and track their status.
                </p>
                <Link to="/leads" className="btn btn-success">
                  View Leads
                </Link>
              </div>
            </div>
          </div>

          {/* Profile */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <i className="bi bi-person-circle display-4 text-warning mb-3"></i>
                <h5 className="card-title fw-bold">My Profile</h5>
                <p className="card-text text-muted">
                  View or update your personal details and preferences.
                </p>
                <Link to="/profile" className="btn btn-warning text-white">
                  View Profile
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Extra Section */}
        <div className="mt-5 text-center">
          <p className="text-muted">
            Need help? Visit our <Link to="/support">Support Center</Link>.
          </p>
        </div>
      </div>
    </>
  );
}

export default DashboardUser;

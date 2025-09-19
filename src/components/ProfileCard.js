// src/components/ProfileCard.js
import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";
import { logout } from "../services/authService";
const ProfileCard = ({ name, email, role, imageUrl }) => {
  return (
    <div className="d-flex justify-content-center mt-5">
      <div
        className="card shadow-lg border-0"
        style={{ width: "320px", borderRadius: "20px" }}
      >
        {/* Profile Image */}
        <div className="text-center mt-4">
          <img
            src={
              imageUrl ||
              "https://via.placeholder.com/100x100.png?text=User"
            }
            alt="Profile"
            className="rounded-circle border border-3 border-primary"
            style={{ width: "100px", height: "100px" }}
          />
        </div>

        {/* User Info */}
        <div className="card-body text-center">
          <h5 className="card-title fw-bold text-primary mb-1">{name}</h5>
          <p className="text-muted mb-2">{email}</p>
          <span className="badge bg-secondary">{role}</span>

          {/* Action Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4">
           <Link to="/edit-profile" className="btn btn-outline-primary btn-sm">
  <i className="bi bi-pencil-square me-1"></i>Edit Profile
</Link>
            <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => {
                              logout();
                              window.location.href = "/login";
                            }}
                          >
                            Logout
                          </button>
          </div>
        </div>

        {/* Footer */}
        <div className="card-footer bg-light text-center small text-muted">
          Member since 2025
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;

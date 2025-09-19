// src/components/IndexPage.js
import React from "react";
import { useNavigate } from "react-router-dom";

const IndexPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-light vh-100 d-flex align-items-center">
      <div className="container text-center">
        <div className="card shadow-lg border-0 rounded-3 p-5">
          <div className="card-body">
            <h1 className="display-4 fw-bold text-primary mb-4">
              Welcome to CRM System
            </h1>
            <p className="lead text-muted mb-4">
              Manage your <strong>Leads</strong>, track progress, and improve your
              productivity with our CRM platform.
            </p>

            {/* Buttons */}
            <div className="d-flex justify-content-center gap-3 mb-4">
              <button
                className="btn btn-primary btn-lg px-4"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="btn btn-success btn-lg px-4"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
            </div>

            {/* Features Section */}
            <div className="row mt-5">
              <div className="col-md-3">
                <div className="p-3 border rounded bg-white shadow-sm">
                  <h5><i class="bi bi-pin-angle-fill"></i> Lead Management</h5>
                  <p className="small text-muted">Track and manage customer leads easily.</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 border rounded bg-white shadow-sm">
                  <h5><i class="bi bi-file-bar-graph-fill text-secondary"></i> Dashboards</h5>
                  <p className="small text-muted">Separate User & Admin dashboards.</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 border rounded bg-white shadow-sm">
                  <h5><i class="bi bi-lock-fill text-success"></i>Secure Login</h5>
                  <p className="small text-muted">JWT authentication for safe access.</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 border rounded bg-white shadow-sm">
                  <h5><i class="bi bi-arrow-left-right text-warning"> </i>Role-Based Access</h5>
                  <p className="small text-muted">Admin & User roles with permissions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>  
    </div>
  );
};

export default IndexPage;

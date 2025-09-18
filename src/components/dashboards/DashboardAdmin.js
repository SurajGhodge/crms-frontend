import React from 'react'
import { useNavigate } from "react-router-dom";
function DashboardAdmin() {
   const navigate = useNavigate();
  return (
   <><div className="container mt-4">
        <h2 className="text-center text-primary mb-4">Admin Dashboard</h2>
        <p className="text-center mb-5">
          Welcome, ! Manage users, leads, and customers from here.
        </p>

        <div className="row g-4">
          {/* Manage Users */}
          <div className="col-md-4">
            <div className="card shadow border-primary">
              <div className="card-body text-center">
                <h5 className="card-title text-primary">👥 Manage Users</h5>
                <p className="card-text">
                  View, add, or delete CRM users and assign roles.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/users")}
                >
                  Go to Users
                </button>
              </div>
            </div>
          </div>

          {/* Manage Leads */}
          <div className="col-md-4">
            <div className="card shadow border-success">
              <div className="card-body text-center">
                <h5 className="card-title text-success">📋 Manage Leads</h5>
                <p className="card-text">
                  Review all sales leads, update their status, or convert them.
                </p>
                <button
                  className="btn btn-success"
                  onClick={() => navigate("/leads/view-admin")}
                >
                  View Leads
                </button>
              </div>
            </div>
          </div>

          {/* Manage Customers */}
          <div className="col-md-4">
            <div className="card shadow border-info">
              <div className="card-body text-center">
                <h5 className="card-title text-info">🏢 Manage Customers</h5>
                <p className="card-text">
                  View and edit all registered customers in the CRM.
                </p>
                <button
                  className="btn btn-info"
                  onClick={() => navigate("/customers/view-admin")}
                >
                  View Customers
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Reports Section */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="card shadow-sm border-secondary">
              <div className="card-body text-center">
                <h5 className="card-title">📊 Reports & Analytics</h5>
                <p className="card-text">
                  Generate performance reports and analyze lead conversion rates.
                </p>
                <button className="btn btn-secondary" disabled>
                  Coming Soon
                </button>
              </div>
            </div>
          </div>
        </div>
      </div></>
  )
}

export default DashboardAdmin
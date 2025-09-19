// src/components/ViewLeadAdmin.js
import React, { useEffect, useState } from "react";
import { getAllLeads, deleteLead } from "../services/LeadService";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./headers/AdminHeader";

function ViewLeadAdmin() {
  const [leads, setLeads] = useState([]);
  const navigate = useNavigate();

  // Fetch leads on component load
  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = () => {
    getAllLeads()
      .then((response) => setLeads(response.data))
      .catch((error) => console.error("Error fetching leads:", error));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      deleteLead(id)
        .then(() => fetchLeads())
        .catch((error) => console.error("Error deleting lead:", error));
    }
  };

  return (
    <>
      <AdminHeader />
      <div className="container mt-4">
        <div className="d-flex justify-content-between mb-3">
          <h2>All Leads (Admin View)</h2>
          <button
            className="btn btn-success"
            onClick={() => navigate("/leads/add")}
          >
            ➕ Add Lead
          </button>
        </div>

        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Created By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.length > 0 ? (
              leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.id}</td>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.status}</td>
                  <td>{lead.createdBy}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => navigate(`/leads/edit/${lead.id}`)}
                    >
                     <i class="bi bi-pen-fill "></i>  Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(lead.id)}
                    >
                    <i class="bi bi-trash3-fill"></i>   Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No Leads Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ViewLeadAdmin;

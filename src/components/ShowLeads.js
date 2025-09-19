import React, { useEffect, useState } from "react";
import { getAllLeads, deleteLead } from "../services/LeadService";
import { useNavigate } from "react-router-dom";
import UserHeader from "./headers/UserHeader";
import { convertLeadToCustomer } from "../services/LeadService";
function ShowLeads() {
  const [leads, setLeads] = useState([]);
  const navigate = useNavigate();

  // Load leads
  useEffect(() => {
    fetchLeads();
  }, []);

const fetchLeads = () => {
    const loggedInEmail = localStorage.getItem("email"); // or decode from JWT
    getAllLeads()
      .then((response) => {
        // Filter only leads created by logged-in user
        const userLeads = response.data.filter(
          (lead) => lead.createdBy === loggedInEmail
        );
        setLeads(userLeads);
      })
      .catch((error) => console.error("Error fetching leads:", error));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      deleteLead(id)
        .then(() => fetchLeads())
        .catch((error) => console.error("Error deleting lead:", error));
    }
  };
  

const handleConvert = (leadId) => {
  const company = prompt("Enter company name for this customer:");
  if (company) {
    convertLeadToCustomer(leadId, company)
      .then(() => {
        alert("Lead converted successfully!");
        fetchLeads(); // refresh list
      })
      .catch((err) => console.error("Error converting lead:", err));
  }
};

  return (
    <>
      <UserHeader />
      <div className="container mt-4">
        <div className="d-flex justify-content-between mb-3">
          <h2>All Leads</h2>
          <button
            className="btn btn-success"
            onClick={() => navigate("/leads/add")}
          >
             Add Lead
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
                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => navigate(`/leads/edit/${lead.id}`)}
                    >
                      <i class="bi bi-pen-fill "></i> Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={() => handleDelete(lead.id)}
                    >
                     <i class="bi bi-trash3-fill"></i>  Delete
                    </button>
                    <button
  className="btn btn-warning btn-sm me-2"
  onClick={() => handleConvert(lead.id)}
>
  <i class="bi bi-shuffle"></i> Convert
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

export default ShowLeads;

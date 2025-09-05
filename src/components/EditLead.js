import React, { useEffect, useState } from "react";
import { getLeadById, updateLead } from "../services/LeadService";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function EditLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    status: "NEW",
  });

  useEffect(() => {
    getLeadById(id)
      .then((response) => setLead(response.data))
      .catch((error) => console.error("Error fetching lead:", error));
  }, [id]);

  const handleChange = (e) => {
    setLead({ ...lead, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateLead(id, lead)
      .then(() => navigate("/leads"))
      .catch((error) => console.error("Error updating lead:", error));
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4 border border-primary"
        style={{ width: "500px", borderRadius: "15px" }}
      >
        <h3 className="text-center mb-4">Edit Lead</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={lead.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={lead.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              name="phone"
              className="form-control"
              value={lead.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Status</label>
            <select
              name="status"
              className="form-select"
              value={lead.status}
              onChange={handleChange}
            >
              <option value="NEW">NEW</option>
              <option value="CONTACTED">CONTACTED</option>
              <option value="QUALIFIED">QUALIFIED</option>
              <option value="CONVERTED">CONVERTED</option>
              <option value="LOST">LOST</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Update Lead
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditLead;

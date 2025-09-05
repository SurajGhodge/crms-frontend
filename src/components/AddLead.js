import React, { useState } from "react";
import { addLead } from "../services/LeadService";

function AddLead() {
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    status: "NEW",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setLead({ ...lead, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addLead(lead)
      .then((response) => {
        setMessage("✅ Lead added successfully!");
        setLead({ name: "", email: "", phone: "", status: "NEW" }); // reset form
      })
      .catch((error) => {
        console.error("Error adding lead:", error);
        setMessage("❌ Failed to add lead.");
      });
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4 border border-info"
        style={{ width: "500px", borderRadius: "15px" }}
      >
        <h3 className="text-center mb-4">Add New Lead</h3>
        {message && <div className="alert alert-info">{message}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter full name"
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
              placeholder="Enter email"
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
              placeholder="Enter phone number"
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
          <button type="submit" className="btn btn-info w-100">
            Save Lead
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddLead;

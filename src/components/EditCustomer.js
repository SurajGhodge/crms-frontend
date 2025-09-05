// src/components/EditCustomer.js
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCustomerById, updateCustomer } from "../services/CustomerService";
import UserHeader from "./headers/UserHeader";

function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  // Load customer data when page opens
  useEffect(() => {
    getCustomerById(id)
      .then((response) => setCustomer(response.data))
      .catch((error) => console.error("Error fetching customer:", error));
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  // Handle update
  const handleSubmit = (e) => {
    e.preventDefault();
    updateCustomer(id, customer)
      .then(() => {
        alert("✅ Customer updated successfully!");
        navigate("/customers");
      })
      .catch((error) => console.error("Error updating customer:", error));
  };

  return (
    <>
      <UserHeader />
      <div className="container mt-5">
        <h2>Edit Customer</h2>
        <form onSubmit={handleSubmit} className="mt-4">
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={customer.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={customer.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input
              type="text"
              className="form-control"
              name="phone"
              value={customer.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Company</label>
            <input
              type="text"
              className="form-control"
              name="company"
              value={customer.company}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary me-2">
            💾 Save
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/customers")}
          >
            ↩️ Cancel
          </button>
        </form>
      </div>
    </>
  );
}

export default EditCustomer;

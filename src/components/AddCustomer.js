import React, { useState } from "react";
// ✅ Import your API/service function (adjust the path as needed)
import { addCustomer } from "../services/CustomerService";

function AddCustomer() {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addCustomer(customer); // ✅ Call API function, not component
      setMessage("✅ Customer added successfully!");
      setCustomer({ name: "", email: "", phone: "", company: "" }); // reset form
    } catch (error) {
      console.error("Error adding customer:", error);
      setMessage("❌ Failed to add customer.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4 border border-info"
        style={{ width: "500px", borderRadius: "15px" }}
      >
        <h3 className="text-center mb-4">Add New Customer</h3>
        {message && <div className="alert alert-info">{message}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter full name"
              value={customer.name}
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
              value={customer.email}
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
              value={customer.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Company</label>
            <input
              type="text"
              name="company"
              className="form-control"
              placeholder="Enter company"
              value={customer.company}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-info w-100">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCustomer;

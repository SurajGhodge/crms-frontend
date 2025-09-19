import React, { useEffect, useState } from "react";
import { getAllCustomers, deleteCustomer } from "../services/CustomerService";
import { useNavigate } from "react-router-dom";
import UserHeader from "./headers/UserHeader";

function ShowCustomers() {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();

  // Load customers
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = () => {
    const loggedInEmail = localStorage.getItem("email"); //  get email
    getAllCustomers()
      .then((response) => {
        // filter customers where createdBy matches logged-in user's email
        const filtered = response.data.filter(
          (c) => c.createdBy === loggedInEmail
        );
        setCustomers(filtered);
      })
      .catch((error) => console.error("Error fetching customers:", error));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      deleteCustomer(id)
        .then(() => fetchCustomers())
        .catch((error) => console.error("Error deleting customer:", error));
    }
  };

  return (
    <>
      <UserHeader />
      <div className="container mt-4">
        <div className="d-flex justify-content-between mb-3">
          <h2>Your Customers</h2>
          <button
            className="btn btn-success"
            onClick={() => navigate("/customers/add")}
          >
            Add
          </button>
        </div>

        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.length > 0 ? (
              customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.company}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => navigate(`/customers/edit/${customer.id}`)}
                    >
                      <i class="bi bi-pen-fill "></i>  Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(customer.id)}
                    >
                      <i class="bi bi-trash3-fill"></i> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No Customers Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ShowCustomers;

// src/services/CustomerService.js
import API from "../api/axios";

// ✅ Add a new customer
export const addCustomer = (customer) => {
  return API.post("/api/customers", customer);
};

// ✅ Get all customers
export const getAllCustomers = () => {
  return API.get("/api/customers");
};

// ✅ Get a customer by ID
export const getCustomerById = (id) => {
  return API.get(`/api/customers/${id}`);
};

// ✅ Update a customer
export const updateCustomer = (id, customer) => {
  return API.put(`/api/customers/${id}`, customer);
};

// ✅ Delete a customer
export const deleteCustomer = (id) => {
  return API.delete(`/api/customers/${id}`);
};

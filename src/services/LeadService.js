// src/services/LeadService.js
import API from "../api/axios";

export const addLead = (lead) => {
  return API.post("/api/leads", lead);
};

export const getAllLeads = () => {
  return API.get("/api/leads");
};

export const getLeadById = (id) => {
  return API.get(`/api/leads/${id}`);
};

export const updateLead = (id, lead) => {
  return API.put(`/api/leads/${id}`, lead);
};

export const deleteLead = (id) => {
  return API.delete(`/api/leads/${id}`);
};
export const convertLeadToCustomer = (leadId, company) => {
  return API.post(`/api/leads/${leadId}/convert?company=${company}`);
};

// src/services/UserService.js
import API from "../api/axios";

export const getAllUsers = () => API.get("/api/users");      // ✅ Named export
export const deleteUser = (id) => API.delete(`/api/users/${id}`);
export const addUser = (user) => API.post("/api/users", user);
export const updateUser = (id, user) => API.put(`/api/users/${id}`, user);
export const getUserById = (id) => API.get(`/api/users/${id}`);
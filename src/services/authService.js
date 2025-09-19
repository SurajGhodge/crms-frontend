// src/services/authService.js
import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

// ------- helpers -------
const parseJwt = (token) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Invalid JWT", e);
    return {};
  }
};

const extractRoleFromPayload = (p = {}) => {
  // common claim shapes
  let role =
    p.role ||
    p.roles?.[0] ||
    (Array.isArray(p.authorities) &&
      (typeof p.authorities[0] === "string"
        ? p.authorities[0]
        : p.authorities[0]?.authority)) ||
    null;

  // sometimes role is in scope/scp (space-delimited)
  if (!role && (p.scope || p.scp)) {
    const scopes = String(p.scope || p.scp).split(" ");
    role = scopes.find((s) => s.startsWith("ROLE_")) || null;
  }

  // normalize
  if (role && !role.startsWith("ROLE_")) role = `ROLE_${role}`;
  return role;
};

// ------- AUTH METHODS -------
export const register = async (userData) => {
  return await axios.post(`${API_URL}/register`, userData);
};

export const login = async (credentials) => {
  const { data } = await axios.post(`${API_URL}/login`, credentials);

  if (data?.token) {
    localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
    localStorage.setItem("userId", data.id);    // ✅ save id
    localStorage.setItem("email", data.email);
    localStorage.setItem("name", data.name);
    // prefer explicit role from backend if present
    let role = data.role;

    // otherwise derive from JWT claims
    if (!role) {
      const payload = parseJwt(data.token);
      role = extractRoleFromPayload(payload);
      console.log("JWT payload:", payload, "Derived role:", role);
    }

    if (role) {
      localStorage.setItem("role", role);
    } else {
      // ensure we don't keep a stale role
      localStorage.removeItem("role");
    }
  }

  return data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

export const getToken = () => localStorage.getItem("token");

// Fallback: recompute role from token if missing
export const getRole = () => {
  const stored = localStorage.getItem("role");
  if (stored) return stored;
  const token = localStorage.getItem("token");
  if (!token) return null;
  const payload = parseJwt(token);
  const role = extractRoleFromPayload(payload);
  if (role) localStorage.setItem("role", role);
  return role;
};

export const isAuthenticated = () => !!getToken();

// attach token on every request
axios.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);
export const registerUser = async (userData) => {
  return await axios.post(`${API_URL}/register`, userData);
};
export const updateUserProfile = (id, userData) => {
  return axios.put(`${API_URL}/users/${id}`, userData, {
    headers: { Authorization: `Bearer ${getToken()}` },
  })};
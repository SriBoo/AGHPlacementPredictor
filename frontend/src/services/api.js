import axios from "axios";

const baseURL =
  (import.meta && import.meta.env && import.meta.env.VITE_BACKEND_URL) ||
  process.env.REACT_APP_BACKEND_URL ||
  "http://localhost:5000/api";

export const api = axios.create({ baseURL });

export const computeReadiness = (payload) => api.post("/readiness", payload);
export const createStudent = (payload) => api.post("/students", payload);
export const getStudent = (id) => api.get(`/student/${id}`);
export const getHistory = (id) => api.get(`/student/${id}/history`);

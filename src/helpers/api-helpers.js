import axios from "axios";

// Base URL for backend API
const API_BASE_URL = "http://localhost:8000/api"; // adjust port if needed

// Create an Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth
export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);

//Membership
export const getMemberships = () => api.get("/memberships");
export const addMembership = (data) => api.post("/memberships", data);
export const updateMembership = (id, data) => api.put(`/memberships/${id}`, data);
export const deleteMembership = (id) => api.delete(`/memberships/${id}`);

// Classes 
export const getClasses = () => api.get("/classes");
export const addClass = (data) => api.post("/classes", data);
export const updateClass = (id, data) => api.put(`/classes/${id}`, data);
export const deleteClass = (id) => api.delete(`/classes/${id}`);

// Testimonials 
export const getTestimonials = () => api.get("/testimonials");
export const addTestimonial = (data) => api.post("/testimonials", data);
export const updateTestimonial = (id, data) => api.put(`/testimonials/${id}`, data);
export const deleteTestimonial = (id) => api.delete(`/testimonials/${id}`);

// Contact
export const sendContactMessage = (data) => api.post("/contact", data);

// FAQ
export const getFaqs = () => api.get("/faqs");
export const addFaq = (data) => api.post("/faqs", data);
export const updateFaq = (id, data) => api.put(`/faqs/${id}`, data);
export const deleteFaq = (id) => api.delete(`/faqs/${id}`);

export default api;

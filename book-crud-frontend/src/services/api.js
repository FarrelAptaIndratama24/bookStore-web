// src/services/api.js
import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const bookAPI = {
  // Get all books
  getAllBooks: () => api.get("/book"),

  // Get book by ID
  getBookById: (id) => api.get(`/book/${id}`),

  // Add new book
  addBook: (bookData) => api.post("/book", bookData),

  // Update book
  updateBook: (id, bookData) => api.patch(`/book/${id}`, bookData),

  // Delete book
  deleteBook: (id) => api.delete(`/book/${id}`),
};

export default api;

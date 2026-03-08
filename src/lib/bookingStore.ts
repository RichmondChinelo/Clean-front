import axios from "axios";

// Base backend URL (without /api to avoid double /api)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// --------- CUSTOMER ---------

export interface Booking {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  state: string;
  address: string;
  service: string;
  date: string;
  time: string;
  squareFootage?: number;
  bedrooms?: number;
  bathrooms?: number;
  kitchens?: number;
  livingAreas?: number;
  floors?: number;
  notes?: string;
  status?: "processing" | "approved" | "completed" | "declined";
}

// Generate a simple reference ID
export const generateReference = () => "BK-" + Math.floor(Math.random() * 1000000);

// Save a new booking
export const saveBooking = async (booking: Booking) => {
  try {
    const res = await axios.post(`${API_URL}/api/bookings`, booking);
    return res.data;
  } catch (err) {
    console.error('Save booking error:', err);
    throw err;
  }
};

// --------- ADMIN ---------

// Check if admin is logged in
export const isAdminLoggedIn = () => !!localStorage.getItem("adminToken");

// Admin login
export const adminLogin = async (email: string, password: string) => {
  try {
    const res = await axios.post(`${API_URL}/api/auth/login`, { email, password });
    if (res.data.token) {
      localStorage.setItem("adminToken", res.data.token);
      return true;
    }
    return false;
  } catch (err) {
    console.error("Admin login error:", err);
    return false;
  }
};

// Get all bookings (with optional status filter and pagination)
export const getBookings = async (page = 1, limit = 10, status?: string) => {
  try {
    const token = localStorage.getItem("adminToken");
    let url = `${API_URL}/api/bookings?page=${page}&limit=${limit}`;
    if (status && status !== "All") url += `&status=${status}`;
    const res = await axios.get(url, { headers: { Authorization: `Bearer ${token}` } });
    return res.data; // should include { bookings, totalPages }
  } catch (err) {
    console.error("Fetch bookings error:", err);
    return { bookings: [], totalPages: 1 };
  }
};

// Delete a booking
export const deleteBooking = async (id: string) => {
  try {
    const token = localStorage.getItem("adminToken");
    const res = await axios.delete(`${API_URL}/api/bookings/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    console.error("Delete booking error:", err);
  }
};

// Update booking status
export const updateBookingStatus = async (id: string, status: Booking["status"]) => {
  try {
    const token = localStorage.getItem("adminToken");
    const res = await axios.put(
      `${API_URL}/api/bookings/${id}`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (err) {
    console.error("Update booking status error:", err);
  }
};
import axios from "axios";
import { Event, Booking, BookingStatus } from "../types";

// API base URL — uses env variable for prod
const API_BASE_URL = process.env.REACT_APP_API_URL || "https://evento-backend-ed2h.onrender.com";

// Fetch all events
const getEvents = async (): Promise<Event[]> => {
  const res = await axios.get<Event[]>(`${API_BASE_URL}/events`);
  return res.data;
};

// Fetch single event
const getEventById = async (id: string): Promise<Event> => {
  const res = await axios.get<Event>(`${API_BASE_URL}/events/${id}`);
  return res.data;
};

// Fetch all bookings
const getAllBookings = async (): Promise<Booking[]> => {
  const res = await axios.get<Booking[]>(`${API_BASE_URL}/bookings`);
  return res.data;
};

// Add new booking
const addBooking = async (
  bookingData: Omit<Booking, "id" | "status" | "checkedIn" | "createdAt">
): Promise<Booking> => {
  const res = await axios.post<Booking>(`${API_BASE_URL}/bookings`, {
    ...bookingData,
    status: BookingStatus.Pending,
    checkedIn: false,
  });
  return res.data;
};

// Find bookings by email + pin
const findBookingsByEmailAndPin = async (email: string, pin: string): Promise<Booking[]> => {
  const res = await axios.get<Booking[]>(`${API_BASE_URL}/bookings/search`, {
    params: { email, pin },
  });
  return res.data;
};

// Update booking
const updateBooking = async (updatedBooking: Booking): Promise<boolean> => {
  await axios.put(`${API_BASE_URL}/bookings/${updatedBooking.id}`, updatedBooking);
  return true;
};

// Check duplicate transaction ID
const isTransactionIdDuplicate = async (transactionId: string): Promise<boolean> => {
  const res = await axios.get<{ duplicate: boolean }>(`${API_BASE_URL}/bookings/duplicate`, {
    params: { transactionId },
  });
  return res.data.duplicate;
};

export const db = {
  getEvents,
  getEventById,
  getAllBookings,
  addBooking,
  findBookingsByEmailAndPin,
  updateBooking,
  isTransactionIdDuplicate,
};


fetch('https://https://evento-backend-ed2h.onrender.com/api/events')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

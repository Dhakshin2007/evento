
import { Event, Booking, BookingStatus } from '../types';
import { EVENTS } from '../constants';

const EVENTS_KEY = 'events';
const BOOKINGS_KEY = 'bookings';

const initializeData = () => {
  if (!localStorage.getItem(EVENTS_KEY)) {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(EVENTS));
  }
  if (!localStorage.getItem(BOOKINGS_KEY)) {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify([]));
  }
};

const getEvents = (): Event[] => {
  const eventsJson = localStorage.getItem(EVENTS_KEY);
  return eventsJson ? JSON.parse(eventsJson) : [];
};

const getEventById = (id: string): Event | undefined => {
  return getEvents().find(event => event.id === id);
};

const getAllBookings = (): Booking[] => {
  const bookingsJson = localStorage.getItem(BOOKINGS_KEY);
  return bookingsJson ? JSON.parse(bookingsJson) : [];
};

const saveAllBookings = (bookings: Booking[]) => {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
};

const addBooking = (bookingData: Omit<Booking, 'id' | 'status' | 'checkedIn' | 'createdAt'>): Booking => {
  const allBookings = getAllBookings();
  const newBooking: Booking = {
    ...bookingData,
    id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    status: BookingStatus.Pending,
    checkedIn: false,
    createdAt: new Date().toISOString(),
  };
  allBookings.push(newBooking);
  saveAllBookings(allBookings);
  return newBooking;
};

const findBookingsByEmailAndPin = (email: string, pin: string): Booking[] => {
  return getAllBookings().filter(b => b.userEmail.toLowerCase() === email.toLowerCase() && b.pin === pin);
};

const findBookingById = (id: string): Booking | undefined => {
  return getAllBookings().find(b => b.id === id);
};

const updateBooking = (updatedBooking: Booking): boolean => {
  let allBookings = getAllBookings();
  const index = allBookings.findIndex(b => b.id === updatedBooking.id);
  if (index !== -1) {
    allBookings[index] = updatedBooking;
    saveAllBookings(allBookings);
    return true;
  }
  return false;
};

const isTransactionIdDuplicate = (transactionId: string): boolean => {
    if (!transactionId) return false;
    const allBookings = getAllBookings();
    return allBookings.some(b => b.transactionId.trim().toLowerCase() === transactionId.trim().toLowerCase());
}

initializeData();

export const db = {
  getEvents,
  getEventById,
  getAllBookings,
  addBooking,
  findBookingsByEmailAndPin,
  findBookingById,
  updateBooking,
  isTransactionIdDuplicate
};

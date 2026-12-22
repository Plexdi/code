import { useSyncExternalStore } from "react";
import sampleBookings from "@/data/sample-bookings.json";

// Bookings are saved in the browser's localStorage, so each browser has
// its own copy. The first time someone opens the app, it starts with the
// sample bookings from data/sample-bookings.json.
//
// Only use this from "use client" components: localStorage doesn't exist
// on the server.

export type Booking = {
  id: string;
  roomId: number;
  name: string;
  email: string;
  // "YYYY-MM-DD"
  date: string;
  // "HH:MM", 24-hour
  start: string;
  end: string;
  groupSize: number;
};

const storageKey = "room-bookings";
// Sent when this tab changes the bookings. Other tabs get a "storage" event.
const changeEvent = "room-bookings-change";

// useSyncExternalStore needs the same array back until the data changes,
// so the parsed bookings are kept here.
let cachedText: string | null = null;
let cachedBookings: Booking[] = [];

function readBookings(): Booking[] {
  let text = localStorage.getItem(storageKey);
  if (text === null) {
    text = JSON.stringify(sampleBookings);
    localStorage.setItem(storageKey, text);
  }
  if (text !== cachedText) {
    cachedText = text;
    try {
      const parsed = JSON.parse(text);
      cachedBookings = Array.isArray(parsed) ? parsed : [];
    } catch {
      cachedBookings = [];
    }
  }
  return cachedBookings;
}

function saveBookings(bookings: Booking[]) {
  localStorage.setItem(storageKey, JSON.stringify(bookings));
  window.dispatchEvent(new Event(changeEvent));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

// All bookings, kept up to date. It's null while the page is first
// loading, because the server can't see localStorage.
export function useBookings(): Booking[] | null {
  return useSyncExternalStore(subscribe, readBookings, () => null);
}

export function addBooking(booking: Booking) {
  saveBookings([...readBookings(), booking]);
}

export function updateBooking(updated: Booking) {
  saveBookings(
    readBookings().map((booking) =>
      booking.id === updated.id ? updated : booking,
    ),
  );
}

export function deleteBooking(id: string) {
  saveBookings(readBookings().filter((booking) => booking.id !== id));
}

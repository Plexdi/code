import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Server-side only: this reads and writes a file on the server's disk.
// Use it from Server Components and Server Actions, never from a
// "use client" component.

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
};

const bookingsFile = path.join(process.cwd(), "data", "bookings.json");

export async function getBookings(): Promise<Booking[]> {
  const text = await readFile(bookingsFile, "utf8");
  return JSON.parse(text);
}

export async function getBooking(id: string) {
  const bookings = await getBookings();
  return bookings.find((booking) => booking.id === id);
}

async function saveBookings(bookings: Booking[]) {
  await writeFile(bookingsFile, JSON.stringify(bookings, null, 2) + "\n");
}

export async function addBooking(booking: Booking) {
  const bookings = await getBookings();
  bookings.push(booking);
  await saveBookings(bookings);
}

// Replaces the booking with the same id. Returns false if there isn't one.
export async function replaceBooking(updated: Booking) {
  const bookings = await getBookings();
  const index = bookings.findIndex((booking) => booking.id === updated.id);
  if (index === -1) return false;
  bookings[index] = updated;
  await saveBookings(bookings);
  return true;
}

// Removes the booking. Returns false if there isn't one.
export async function deleteBooking(id: string) {
  const bookings = await getBookings();
  const remaining = bookings.filter((booking) => booking.id !== id);
  if (remaining.length === bookings.length) return false;
  await saveBookings(remaining);
  return true;
}

// True if the room already has a booking that overlaps this time slot.
// When editing, pass the booking's own id so it doesn't clash with itself.
export function isRoomTaken(
  bookings: Booking[],
  roomId: number,
  date: string,
  start: string,
  end: string,
  ignoreId?: string,
) {
  return bookings.some(
    (booking) =>
      booking.id !== ignoreId &&
      booking.roomId === roomId &&
      booking.date === date &&
      start < booking.end &&
      end > booking.start,
  );
}

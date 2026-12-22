"use server";

import { revalidatePath } from "next/cache";
import {
  addBooking,
  deleteBooking,
  getBookings,
  isRoomTaken,
  replaceBooking,
  type Booking,
} from "@/data/bookings";
import { rooms } from "@/data/rooms";

export type BookingInput = {
  name: string;
  email: string;
  roomId: number;
  date: string;
  start: string;
  end: string;
};

export type BookingResult = { ok: true } | { ok: false; error: string };

type CheckResult =
  | { ok: true; booking: Omit<Booking, "id"> }
  | { ok: false; error: string };

// Anyone can call a Server Action directly, so every check the form does
// is repeated here. ignoreId is the booking being edited, if any.
async function checkBooking(
  input: BookingInput,
  ignoreId?: string,
): Promise<CheckResult> {
  const name = String(input.name ?? "").trim();
  const email = String(input.email ?? "").trim();
  const { roomId, date, start, end } = input;

  if (!name || !email.includes("@")) {
    return { ok: false, error: "Enter your name and a valid email." };
  }
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !/^\d{2}:\d{2}$/.test(start) ||
    !/^\d{2}:\d{2}$/.test(end)
  ) {
    return { ok: false, error: "Enter a valid date and times." };
  }
  if (end <= start) {
    return { ok: false, error: "The end time must be after the start time." };
  }

  const room = rooms.find((r) => r.id === roomId);
  if (!room) {
    return { ok: false, error: "Choose a room." };
  }
  if (room.status === "maintenance") {
    return { ok: false, error: `${room.name} is closed for maintenance.` };
  }
  if (start < room.openTime || end > room.closeTime) {
    return {
      ok: false,
      error: `${room.name} is only open ${room.openTime}–${room.closeTime}.`,
    };
  }

  const bookings = await getBookings();
  if (isRoomTaken(bookings, roomId, date, start, end, ignoreId)) {
    return {
      ok: false,
      error: `${room.name} is already booked at that time.`,
    };
  }

  return { ok: true, booking: { roomId, name, email, date, start, end } };
}

// Bookings show on several pages, so refresh them all after a change.
function refreshPages() {
  revalidatePath("/", "layout");
}

export async function createBooking(
  input: BookingInput,
): Promise<BookingResult> {
  const check = await checkBooking(input);
  if (!check.ok) return check;

  await addBooking({ id: crypto.randomUUID(), ...check.booking });
  refreshPages();
  return { ok: true };
}

export async function updateBooking(
  id: string,
  input: BookingInput,
): Promise<BookingResult> {
  const check = await checkBooking(input, id);
  if (!check.ok) return check;

  const found = await replaceBooking({ id, ...check.booking });
  if (!found) {
    return { ok: false, error: "This booking no longer exists." };
  }
  refreshPages();
  return { ok: true };
}

export async function cancelBooking(id: string): Promise<BookingResult> {
  const found = await deleteBooking(String(id));
  if (!found) {
    return { ok: false, error: "This booking no longer exists." };
  }
  refreshPages();
  return { ok: true };
}

import { rooms, type Room } from "@/data/rooms";
import type { Booking } from "@/lib/booking-store";

// What the user searches for on the Create booking page.
export type RoomSearch = {
  // "YYYY-MM-DD"
  date: string;
  // "HH:MM", 24-hour
  start: string;
  // In minutes.
  duration: number;
  groupSize: number;
};

export const MAX_DURATION = 120;
export const DURATION_OPTIONS = [30, 60, 90, 120];
export const LARGEST_ROOM = Math.max(...rooms.map((room) => room.capacity));

// "09:30" -> 570
export function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

// 570 -> "09:30"
export function toTime(minutes: number) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  const mins = String(minutes % 60).padStart(2, "0");
  return `${hours}:${mins}`;
}

export function endTime(start: string, duration: number) {
  return toTime(toMinutes(start) + duration);
}

// Returns what's wrong with the search, or null if it's fine.
export function checkSearch(search: RoomSearch, now = new Date()) {
  const { date, start, duration, groupSize } = search;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(start)) {
    return "Choose a date and start time.";
  }
  if (!Number.isInteger(duration) || duration <= 0) {
    return "Choose how long you need the room for.";
  }
  if (duration > MAX_DURATION) {
    return "Bookings can be at most 2 hours.";
  }
  if (!Number.isInteger(groupSize) || groupSize < 1) {
    return "Enter a group size of at least 1.";
  }
  if (groupSize > LARGEST_ROOM) {
    return `The largest room fits ${LARGEST_ROOM} people.`;
  }
  if (toMinutes(start) + duration > 24 * 60) {
    return "The booking must end by midnight.";
  }

  // Today's date and time in the user's own time zone.
  const today = now.toLocaleDateString("en-CA");
  const timeNow = toTime(now.getHours() * 60 + now.getMinutes());
  if (date < today) {
    return "The date can't be in the past.";
  }
  if (date === today && start < timeNow) {
    return "That start time has already passed.";
  }

  return null;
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

// Rooms that are open, big enough and not booked for the whole search.
// Smallest rooms first, so big rooms are left for big groups.
export function findAvailableRooms(
  search: RoomSearch,
  bookings: Booking[],
  ignoreId?: string,
): Room[] {
  const end = endTime(search.start, search.duration);

  return rooms
    .filter(
      (room) =>
        room.status === "available" &&
        room.capacity >= search.groupSize &&
        search.start >= room.openTime &&
        end <= room.closeTime &&
        !isRoomTaken(bookings, room.id, search.date, search.start, end, ignoreId),
    )
    .toSorted((a, b) => a.capacity - b.capacity);
}

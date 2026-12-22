// "maintenance" rooms can't be booked at all. Whether a room is free at a
// given date and time comes from the bookings (see lib/booking-store.ts).
export type RoomStatus = "available" | "maintenance";

export type Room = {
  id: number;
  name: string;
  building: string;
  capacity: number;
  // Opening hours, in 24-hour "HH:MM" format like the form's time inputs.
  openTime: string;
  closeTime: string;
  status: RoomStatus;
};

export const rooms: Room[] = [
  { id: 1, name: "Library Study Room 1", building: "Library", capacity: 4, openTime: "08:00", closeTime: "22:00", status: "available" },
  { id: 2, name: "Library Study Room 2", building: "Library", capacity: 6, openTime: "08:00", closeTime: "22:00", status: "available" },
  { id: 3, name: "Library Study Room 3", building: "Library", capacity: 8, openTime: "08:00", closeTime: "22:00", status: "available" },
  { id: 4, name: "Seminar Room A", building: "Main Building", capacity: 20, openTime: "09:00", closeTime: "18:00", status: "available" },
  { id: 5, name: "Seminar Room B", building: "Main Building", capacity: 30, openTime: "09:00", closeTime: "18:00", status: "available" },
  { id: 6, name: "Computer Lab 1", building: "Engineering Block", capacity: 25, openTime: "09:00", closeTime: "17:00", status: "available" },
  { id: 7, name: "Computer Lab 2", building: "Engineering Block", capacity: 25, openTime: "09:00", closeTime: "17:00", status: "maintenance" },
  { id: 8, name: "Computer Lab 3", building: "Engineering Block", capacity: 40, openTime: "09:00", closeTime: "17:00", status: "available" },
];

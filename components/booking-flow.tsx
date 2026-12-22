"use client";

import Link from "next/link";
import { useState } from "react";
import { AvailableRooms } from "@/components/available-rooms";
import { Button } from "@/components/button";
import { InputField, SelectField } from "@/components/form-fields";
import { rooms } from "@/data/rooms";
import {
  checkSearch,
  DURATION_OPTIONS,
  endTime,
  findAvailableRooms,
  LARGEST_ROOM,
  toMinutes,
  type RoomSearch,
} from "@/lib/booking-rules";
import {
  addBooking,
  updateBooking,
  useBookings,
  type Booking,
} from "@/lib/booking-store";
import { formatDate, formatDuration } from "@/lib/format";

const durationOptions = DURATION_OPTIONS.map((minutes) => ({
  value: String(minutes),
  label: formatDuration(minutes),
}));

type BookingFlowProps = {
  // Pass a booking to change it. Leave it out to make a new booking.
  booking?: Booking;
};

// 1. Search by date, time, duration and group size.
// 2. Pick one of the rooms that are free.
// 3. Enter your details and confirm.
export function BookingFlow({ booking }: BookingFlowProps) {
  const bookings = useBookings();

  // Search fields
  const [date, setDate] = useState(booking?.date ?? "");
  const [start, setStart] = useState(booking?.start ?? "");
  const [duration, setDuration] = useState(
    booking
      ? String(toMinutes(booking.end) - toMinutes(booking.start))
      : "60",
  );
  const [groupSize, setGroupSize] = useState(
    booking ? String(booking.groupSize) : "",
  );

  // The search the results are for. null until the user searches.
  const [search, setSearch] = useState<RoomSearch | null>(null);
  const [roomId, setRoomId] = useState<number | null>(null);

  // Your details
  const [name, setName] = useState(booking?.name ?? "");
  const [email, setEmail] = useState(booking?.email ?? "");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Old results don't match once a search field changes.
  function changeSearchField(setter: (value: string) => void) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setter(e.target.value);
      setSearch(null);
      setRoomId(null);
      setError("");
      setSuccess("");
    };
  }

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: RoomSearch = {
      date,
      start,
      duration: Number(duration),
      groupSize: Number(groupSize),
    };

    const problem = checkSearch(next);
    setSuccess("");
    setRoomId(null);
    if (problem) {
      setError(problem);
      setSearch(null);
      return;
    }
    setError("");
    setSearch(next);
  }

  const availableRooms =
    search && bookings ? findAvailableRooms(search, bookings, booking?.id) : [];
  const chosenRoom = rooms.find((room) => room.id === roomId);

  function handleConfirm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!search || !chosenRoom || !bookings) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail.includes("@")) {
      setError("Enter your name and a valid email.");
      return;
    }

    // Check again: time has passed, and another tab may have booked it.
    const problem = checkSearch(search);
    if (problem) {
      setError(problem);
      return;
    }
    const stillFree = findAvailableRooms(search, bookings, booking?.id).some(
      (room) => room.id === chosenRoom.id,
    );
    if (!stillFree) {
      setError(`${chosenRoom.name} is no longer free. Search again.`);
      return;
    }

    const details = {
      roomId: chosenRoom.id,
      name: trimmedName,
      email: trimmedEmail,
      date: search.date,
      start: search.start,
      end: endTime(search.start, search.duration),
      groupSize: search.groupSize,
    };

    if (booking) {
      updateBooking({ id: booking.id, ...details });
      setSuccess("Your changes are saved.");
    } else {
      addBooking({ id: crypto.randomUUID(), ...details });
      setSuccess(
        `${chosenRoom.name} is booked for ${formatDate(details.date)}, ${details.start}–${details.end}.`,
      );
    }
    setError("");
    setSearch(null);
    setRoomId(null);
  }

  return (
    <div className="space-y-6">
      <form className="space-y-4" onSubmit={handleSearch}>
        <InputField
          label="Date"
          name="date"
          type="date"
          required
          value={date}
          onChange={changeSearchField(setDate)}
        />
        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Start time"
            name="start"
            type="time"
            required
            value={start}
            onChange={changeSearchField(setStart)}
          />
          <SelectField
            label="Duration"
            name="duration"
            placeholder="Choose"
            options={durationOptions}
            required
            value={duration}
            onChange={changeSearchField(setDuration)}
          />
        </div>
        <InputField
          label="Group size"
          name="groupSize"
          type="number"
          inputMode="numeric"
          min={1}
          max={LARGEST_ROOM}
          required
          value={groupSize}
          onChange={changeSearchField(setGroupSize)}
        />
        <Button type="submit" disabled={!bookings}>
          Find available rooms
        </Button>
      </form>

      {search && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Available rooms</h2>
          <p className="text-sm">
            {formatDate(search.date)}, {search.start}–
            {endTime(search.start, search.duration)} · {search.groupSize}{" "}
            {search.groupSize === 1 ? "person" : "people"}
          </p>
          <AvailableRooms
            rooms={availableRooms}
            chosenRoomId={roomId}
            onChoose={(id) => {
              setRoomId(id);
              setError("");
            }}
          />
        </section>
      )}

      {search && chosenRoom && (
        <form className="space-y-4" onSubmit={handleConfirm}>
          <h2 className="text-lg font-bold">Your details</h2>
          <InputField
            label="Full name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <InputField
            label="University email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit">
            {booking ? "Save changes" : `Book ${chosenRoom.name}`}
          </Button>
        </form>
      )}

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}
      {success && (
        <p role="status" className="text-green-700 dark:text-green-500">
          {success}{" "}
          {!booking && (
            <Link href="/view-booking" className="underline">
              View bookings
            </Link>
          )}
        </p>
      )}
    </div>
  );
}

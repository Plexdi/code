'use client'
import { Button } from "@/components/button";
import { InputField, SelectField } from "@/components/form-fields";
import { createBooking, updateBooking } from "@/app/actions";
import type { Booking } from "@/data/bookings";
import { rooms } from "@/data/rooms";
import { useState, useTransition } from "react";

// Only rooms that aren't under maintenance can be picked.
const roomOptions = rooms
  .filter((room) => room.status === "available")
  .map((room) => ({
    value: String(room.id),
    label: `${room.name} (${room.openTime}–${room.closeTime})`,
  }));

type BookingFormProps = {
  // Pass a booking to edit it. Leave it out to make a new booking.
  booking?: Booking;
};

export function BookingForm({ booking }: BookingFormProps) {
  const [name, setFullname] = useState(booking?.name ?? "");
  const [email, setEmail] = useState(booking?.email ?? "");
  const [room, setRoom] = useState(booking ? String(booking.roomId) : "");
  const [date, setDate] = useState(booking?.date ?? "");
  const [start, setStart] = useState(booking?.start ?? "");
  const [end, setEnd] = useState(booking?.end ?? "");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSaving, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Today's date as YYYY-MM-DD in the user's own time zone.
    const today = new Date().toLocaleDateString("en-CA");

    if (date < today) {
      setError("The date can't be in the past.");
      return;
    }
    if (end <= start) {
      setError("The end time must be after the start time.");
      return;
    }

    setError("");
    setSuccess("");
    startTransition(async () => {
      const input = { name, email, roomId: Number(room), date, start, end };

      if (booking) {
        const result = await updateBooking(booking.id, input);
        if (result.ok) {
          setSuccess("Your changes are saved.");
        } else {
          setError(result.error);
        }
        return;
      }

      const result = await createBooking(input);
      if (result.ok) {
        setSuccess("Your room is booked.");
        setRoom("");
        setDate("");
        setStart("");
        setEnd("");
      } else {
        setError(result.error);
      }
    });
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <InputField
        label="Full name"
        name="name"
        type="text"
        value={name}
        onChange={(e) => setFullname(e.target.value)}
        autoComplete="name"
        required
      />
      <InputField
        label="University email"
        name="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)} //helps render text 
        autoComplete="email"
        required
      />
      <SelectField
        label="Room"
        name="room"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
        placeholder="Select a room"
        options={roomOptions}
        required
      />
      <InputField label="Date" name="date" type="date" required value={date} onChange={(e) => setDate(e.target.value)}/>
      <div className="grid grid-cols-2 gap-4">
        <InputField label="Start time" name="start" type="time" required value={start} onChange={(e) => setStart(e.target.value)} />
        <InputField label="End time" name="end" type="time" required value={end} onChange={(e) => setEnd(e.target.value)}/>
      </div>

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}
      {success && (
        <p role="status" className="text-green-700">
          {success}
        </p>
      )}

      <Button type="submit" disabled={isSaving}>
        {booking
          ? isSaving
            ? "Saving…"
            : "Save changes"
          : isSaving
            ? "Booking…"
            : "Find available room"}
      </Button>
    </form>
  );
}

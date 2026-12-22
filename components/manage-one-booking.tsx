"use client";

import { BookingFlow } from "@/components/booking-flow";
import { CancelBookingButton } from "@/components/cancel-booking-button";
import { rooms } from "@/data/rooms";
import { useBookings } from "@/lib/booking-store";
import { formatDate } from "@/lib/format";

export function ManageOneBooking({ id }: { id: string }) {
  const bookings = useBookings();

  if (bookings === null) {
    return <p>Loading booking…</p>;
  }

  const booking = bookings.find((b) => b.id === id);
  if (!booking) {
    return <p>This booking doesn&apos;t exist. It may have been cancelled.</p>;
  }

  const room = rooms.find((r) => r.id === booking.roomId);

  return (
    <div className="space-y-6">
      <section className="rounded border border-gray-400 px-4 py-3">
        <h2 className="font-medium">{room?.name ?? "Unknown room"}</h2>
        {room && <p className="text-sm">{room.building}</p>}
        <p className="mt-1">
          {formatDate(booking.date)}, {booking.start}–{booking.end}
        </p>
        <p className="text-sm">
          {booking.groupSize} {booking.groupSize === 1 ? "person" : "people"} ·
          Booked by {booking.name} ({booking.email})
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold">Change booking</h2>
        <p className="text-sm">
          Search again to move it to another time or room.
        </p>
        {/* key resets the form if a different booking is shown. */}
        <BookingFlow key={booking.id} booking={booking} />
      </section>

      <CancelBookingButton id={booking.id} />
    </div>
  );
}

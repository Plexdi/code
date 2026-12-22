"use client";

import Link from "next/link";
import { rooms } from "@/data/rooms";
import { useBookings } from "@/lib/booking-store";
import { formatDate } from "@/lib/format";

type BookingListProps = {
  // Show a "Manage" link on each booking.
  showManageLinks?: boolean;
};

export function BookingList({ showManageLinks }: BookingListProps) {
  const bookings = useBookings();

  if (bookings === null) {
    return <p>Loading bookings…</p>;
  }
  if (bookings.length === 0) {
    return <p>No bookings yet.</p>;
  }

  // Soonest first.
  const sorted = bookings.toSorted((a, b) =>
    `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`),
  );

  return (
    <ul className="space-y-3">
      {sorted.map((booking) => {
        const room = rooms.find((r) => r.id === booking.roomId);
        return (
          <li
            key={booking.id}
            className="rounded border border-gray-400 px-4 py-3"
          >
            <p className="font-medium">{room?.name ?? "Unknown room"}</p>
            {room && <p className="text-sm">{room.building}</p>}
            <p className="mt-1">
              {formatDate(booking.date)}, {booking.start}–{booking.end}
            </p>
            <p className="text-sm">
              Booked by {booking.name} for {booking.groupSize}{" "}
              {booking.groupSize === 1 ? "person" : "people"}
            </p>
            {showManageLinks && (
              <Link
                href={`/manage-booking/${booking.id}`}
                className="mt-2 inline-block font-medium text-blue-700 underline hover:no-underline dark:text-blue-400"
              >
                Manage
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

import Link from "next/link";
import { getBookings } from "@/data/bookings";
import { rooms } from "@/data/rooms";

// "2027-01-11" -> "Mon, 11 Jan 2027"
export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

type BookingListProps = {
  // Show a "Manage" link on each booking.
  showManageLinks?: boolean;
};

export async function BookingList({ showManageLinks }: BookingListProps) {
  const bookings = await getBookings();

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
            <p className="text-sm">Booked by {booking.name}</p>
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

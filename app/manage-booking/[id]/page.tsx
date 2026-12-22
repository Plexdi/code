import { Suspense } from "react";
import { BookingForm } from "@/components/booking-form";
import { formatDate } from "@/components/booking-list";
import { CancelBookingButton } from "@/components/cancel-booking-button";
import { PageCard } from "@/components/page-card";
import { getBooking } from "@/data/bookings";
import { rooms } from "@/data/rooms";

type ManageOneBookingPageProps = {
  params: Promise<{ id: string }>;
};

export default function ManageOneBookingPage({
  params,
}: ManageOneBookingPageProps) {
  return (
    <PageCard
      title="Manage booking"
      backHref="/manage-booking"
      backLabel="All bookings"
    >
      {/* The booking id is only known when someone visits the page. */}
      <Suspense fallback={<p>Loading booking…</p>}>
        {params.then(({ id }) => (
          <BookingDetails id={id} />
        ))}
      </Suspense>
    </PageCard>
  );
}

async function BookingDetails({ id }: { id: string }) {
  const booking = await getBooking(id);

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
          Booked by {booking.name} ({booking.email})
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold">Change booking</h2>
        {/* key resets the form if a different booking is shown. */}
        <BookingForm key={booking.id} booking={booking} />
      </section>

      <CancelBookingButton id={booking.id} />
    </div>
  );
}

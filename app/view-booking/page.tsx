import { Suspense } from "react";
import { BookingList } from "@/components/booking-list";
import { PageCard } from "@/components/page-card";

export default function ViewBookingPage() {
  return (
    <PageCard title="View booking" backHref="/" backLabel="Back to menu">
      {/* Bookings are read fresh on every visit, so they load in here. */}
      <Suspense fallback={<p>Loading bookings…</p>}>
        <BookingList />
      </Suspense>
    </PageCard>
  );
}

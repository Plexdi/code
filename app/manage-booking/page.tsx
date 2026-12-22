import { Suspense } from "react";
import { BookingList } from "@/components/booking-list";
import { PageCard } from "@/components/page-card";

export default function ManageBookingPage() {
  return (
    <PageCard title="Manage booking" backHref="/" backLabel="Back to menu">
      <p>Choose a booking to change or cancel it.</p>
      <Suspense fallback={<p>Loading bookings…</p>}>
        <BookingList showManageLinks />
      </Suspense>
    </PageCard>
  );
}

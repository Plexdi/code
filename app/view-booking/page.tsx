import { BookingList } from "@/components/booking-list";
import { PageCard } from "@/components/page-card";

export default function ViewBookingPage() {
  return (
    <PageCard title="View booking" backHref="/" backLabel="Back to menu">
      <BookingList />
    </PageCard>
  );
}

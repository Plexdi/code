import { BookingFlow } from "@/components/booking-flow";
import { PageCard } from "@/components/page-card";

export default function CreateBookingPage() {
  return (
    <PageCard title="Create booking" backHref="/" backLabel="Back to menu">
      <p>Search for a time, then choose from the rooms that are free.</p>
      <BookingFlow />
    </PageCard>
  );
}

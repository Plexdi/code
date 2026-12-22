import { BookingForm } from "@/components/booking-form";
import { PageCard } from "@/components/page-card";

export default function CreateBookingPage() {
  return (
    <PageCard title="Create booking" backHref="/" backLabel="Back to menu">
      <BookingForm />
    </PageCard>
  );
}

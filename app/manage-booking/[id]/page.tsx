import { Suspense } from "react";
import { ManageOneBooking } from "@/components/manage-one-booking";
import { PageCard } from "@/components/page-card";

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
          <ManageOneBooking id={id} />
        ))}
      </Suspense>
    </PageCard>
  );
}

import { PageCard } from "@/components/page-card";
import { SelectionsCard } from "@/components/selections";

export default function Home() {
  return (
    <PageCard title="University room booking">
      <SelectionsCard title="Create booking" href="/create-booking" />
      <SelectionsCard title="View booking" href="/view-booking" />
      <SelectionsCard title="Manage booking" href="/manage-booking" />
    </PageCard>
  );
}

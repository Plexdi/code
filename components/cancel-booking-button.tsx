"use client";

import { useRouter } from "next/navigation";
import { deleteBooking } from "@/lib/booking-store";

export function CancelBookingButton({ id }: { id: string }) {
  const router = useRouter();

  function handleClick() {
    if (!confirm("Cancel this booking? This can't be undone.")) return;
    deleteBooking(id);
    router.push("/manage-booking");
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full cursor-pointer rounded border border-red-600 px-3 py-2 font-medium text-red-600 hover:bg-red-600 hover:text-white"
    >
      Cancel booking
    </button>
  );
}

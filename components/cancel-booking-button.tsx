"use client";

import { cancelBooking } from "@/app/actions";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function CancelBookingButton({ id }: { id: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isCancelling, startTransition] = useTransition();

  function handleClick() {
    if (!confirm("Cancel this booking? This can't be undone.")) return;

    setError("");
    startTransition(async () => {
      const result = await cancelBooking(id);
      if (result.ok) {
        router.push("/manage-booking");
      } else {
        setError(result.error);
      }
    });
  }

  return (
    <div className="space-y-2">
      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={handleClick}
        disabled={isCancelling}
        className="w-full cursor-pointer rounded border border-red-600 px-3 py-2 font-medium text-red-600 hover:bg-red-600 hover:text-white"
      >
        {isCancelling ? "Cancelling…" : "Cancel booking"}
      </button>
    </div>
  );
}

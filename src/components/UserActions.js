"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  toggleUserStatus,
  deleteUser,
} from "@/app/admin/users/actions";

export default function UserActions({ userId, isActive }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const router = useRouter();

  function handleStatusChange() {
    setMessage("");

    startTransition(async () => {
      const result = await toggleUserStatus(userId);
      setMessage(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this user?"
    );

    if (!confirmed) return;

    setMessage("");

    startTransition(async () => {
      const result = await deleteUser(userId);
      setMessage(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleStatusChange}
          disabled={isPending}
          className={`rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${
            isActive
              ? "bg-amber-100 text-amber-700 hover:bg-amber-200"
              : "bg-green-100 text-green-700 hover:bg-green-200"
          }`}
        >
          {isPending
            ? "Please wait..."
            : isActive
              ? "Deactivate"
              : "Activate"}
        </button>

        <button
          onClick={handleDelete}
          disabled={isPending}
          className="rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-200 disabled:opacity-50"
        >
          Delete
        </button>
      </div>

      {message && (
        <p className="text-xs text-slate-500">{message}</p>
      )}
    </div>
  );
}
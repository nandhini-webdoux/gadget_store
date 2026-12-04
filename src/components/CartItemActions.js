
"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  updateCartQuantity,
  removeCartItem,
} from "@/app/cart/actions";

export default function CartItemActions({ itemId, quantity, stock }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function changeQuantity(change) {
    startTransition(async () => {
      const result = await updateCartQuantity(itemId, change);

      if (!result.success) {
        alert(result.message);
        return;
      }

      router.refresh();
    });
  }

  function handleRemove() {
    startTransition(async () => {
      const result = await removeCartItem(itemId);

      if (result.success) {
        router.refresh();
      } else {
        alert(result.message);
      }
    });
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <div className="flex items-center overflow-hidden rounded-lg border border-slate-300">
        <button
          type="button"
          onClick={() => changeQuantity(-1)}
          disabled={isPending}
          className="px-3 py-2 hover:bg-slate-100 disabled:opacity-50"
        >
          −
        </button>

        <span className="min-w-10 text-center text-sm font-semibold">
          {quantity}
        </span>

        <button
          type="button"
          onClick={() => changeQuantity(1)}
          disabled={isPending || quantity >= stock}
          className="px-3 py-2 hover:bg-slate-100 disabled:opacity-50"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={handleRemove}
        disabled={isPending}
        className="text-sm font-medium text-red-600 hover:underline disabled:opacity-50"
      >
        Remove
      </button>
    </div>
  );
}

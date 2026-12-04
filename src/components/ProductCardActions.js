
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/app/cart/actions";

export default function ProductCardActions({ productId, stock }) {
  const [added, setAdded] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleAddToCart() {
    if (added) {
      router.push("/cart");
      return;
    }

    startTransition(async () => {
      const result = await addToCart(productId);

      if (result.success) {
        setAdded(true);
      } else {
        alert(result.message);
      }
    });
  }

  function handleBuyNow() {
    router.push(`/checkout?productId=${productId}`);
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={handleAddToCart}
        disabled={isPending || stock <= 0}
        className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-semibold text-white transition
          ${
            added
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "bg-slate-800 hover:bg-slate-900"
          }
          disabled:cursor-not-allowed disabled:opacity-50`}
      >
        {isPending
          ? "Adding..."
          : stock <= 0
          ? "Sold Out"
          : added
          ? "View Cart"
          : "Add to Cart"}
      </button>

      <button
        onClick={handleBuyNow}
        disabled={stock <= 0}
        className="flex-1 rounded-lg bg-orange-500 px-3 py-2.5
          text-sm font-semibold text-white transition
          hover:bg-orange-600 disabled:cursor-not-allowed
          disabled:opacity-50"
      >
        Buy Now
      </button>
    </div>
  );
}


"use client";

import { useActionState } from "react";
import { placeOrder } from "./actions";

const initialState = {
  error: "",
};

export default function CheckoutForm({ cartItems, totalItems, grandTotal }) {
  const [state, formAction, isPending] = useActionState(
    placeOrder,
    initialState
  );

  return (
    <form action={formAction} className="space-y-8">
      {/* Order Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Order Summary
        </h2>

        <div className="mt-6 space-y-5">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border-b border-slate-100 pb-5"
            >
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2">
                <img
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-slate-900">
                  {item.product.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Quantity: {item.quantity}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  ₹{item.product.price.toLocaleString("en-IN")} each
                </p>
              </div>

              <p className="shrink-0 font-bold text-slate-900">
                ₹
                {(item.product.price * item.quantity).toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex justify-between text-sm text-slate-600">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="flex justify-between text-sm text-slate-600">
            <span>Delivery</span>
            <span className="font-medium text-green-600">Free</span>
          </div>

          <div className="flex justify-between border-t border-slate-200 pt-4">
            <span className="font-bold text-slate-900">Total Amount</span>
            <span className="text-xl font-bold text-slate-900">
              ₹{grandTotal.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </section>

      {/* Delivery Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Delivery Information
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Enter the details where you want your order delivered.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              name="customerName"
              type="text"
              required
              maxLength={100}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Phone Number
            </label>
            <input
              name="phone"
              type="tel"
              required
              maxLength={10}
              pattern="[0-9]{10}"
              placeholder="Enter your 10-digit phone number"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Address
            </label>
            <textarea
              name="address"
              required
              maxLength={500}
              rows={3}
              placeholder="House number, street and area"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              City
            </label>
            <input
              name="city"
              type="text"
              required
              maxLength={100}
              placeholder="Enter city"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              State
            </label>
            <input
              name="state"
              type="text"
              required
              maxLength={100}
              placeholder="Enter state"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Pincode
            </label>
            <input
              name="pincode"
              type="text"
              required
              maxLength={6}
              pattern="[0-9]{6}"
              placeholder="Enter 6-digit pincode"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {state?.error && (
          <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-7 w-full rounded-xl bg-slate-900 px-5 py-3.5 font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Placing Order..." : "Place Order"}
        </button>

        <p className="mt-3 text-center text-xs text-slate-500">
          No online payment is required. Your order will be placed directly.
        </p>
      </section>
    </form>
  );
}

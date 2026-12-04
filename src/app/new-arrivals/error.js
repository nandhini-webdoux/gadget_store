"use client";

export default function NewArrivalsError({ error, reset }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8">
        <h2 className="text-xl font-bold text-rose-900">
          Failed to load New Arrivals
        </h2>
        <p className="mt-2 text-sm text-rose-700">
          {error?.message || "Something went wrong while fetching new arrivals."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
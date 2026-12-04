"use client";

export default function ProductsError({ error, reset }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <div className="text-5xl">⚠️</div>

      <h1 className="mt-5 text-2xl font-bold text-slate-900">
        Something went wrong!
      </h1>

      <p className="mt-3 max-w-md text-slate-500">
        We couldn't load the products. Please try again.
      </p>

      <button
        onClick={() => reset()}
        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Try Again
      </button>
    </div>
  );
}
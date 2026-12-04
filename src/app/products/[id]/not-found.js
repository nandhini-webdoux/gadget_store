import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-5xl font-bold text-slate-900">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Product Not Found
      </h2>

      <p className="mt-2 text-slate-500">
        Sorry, the product you are looking for does not exist.
      </p>

      <Link
        href="/products"
        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Back to Products
      </Link>
    </div>
  );
}
import Image from "next/image";
import Link from "next/link";
import ProductCardActions from "./ProductCardActions";

function getStockBadge(stock) {
  if (stock <= 0) {
    return {
      label: "Sold Out",
      className: "bg-rose-100 text-rose-700 ring-1 ring-rose-200",
    };
  }
  if (stock <= 5) {
    return {
      label: `Only ${stock} left`,
      className: "bg-amber-100 text-amber-800 ring-1 ring-amber-200",
    };
  }
  return {
    label: "In Stock",
    className: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  };
}

export default function ProductCard({ product }) {
  const badge = getStockBadge(product.stock);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg">
      {/* Product image */}
      <Link
        href={`/products/${product.id}`}
        className="relative flex h-52 items-center justify-center overflow-hidden border-b border-slate-100 bg-slate-50/80 p-5"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-5 transition duration-300 group-hover:scale-105"
        />

        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${badge.className}`}
        >
          {badge.label}
        </span>
      </Link>

      {/* Product details */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <span>{product.brand}</span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 normal-case font-medium text-slate-600">
              {product.category}
            </span>
          </div>

          <h2 className="mt-2 line-clamp-1 text-lg font-bold text-slate-900 transition group-hover:text-indigo-600">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h2>

          {product.description && (
            <p className="mt-1 line-clamp-1 text-xs text-slate-500">
              {product.description}
            </p>
          )}
        </div>

        <div className="mt-4 space-y-4 border-t border-slate-100 pt-3.5">
          <div className="flex items-center justify-between">
            <p className="text-xl font-extrabold tabular-nums text-slate-900">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </p>
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200/70">
              ★ {product.rating || "N/A"}
            </span>
          </div>

          <ProductCardActions
            productId={product.id}
            stock={product.stock}
          />
        </div>
      </div>
    </article>
  );
}
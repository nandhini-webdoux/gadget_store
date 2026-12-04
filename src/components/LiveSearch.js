
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function LiveSearch() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const searchText = search.trim();

    // Require at least 2 characters
    if (searchText.length < 2) {
      setProducts([]);
      setLoading(false);
      setError("");
      return;
    }

    // Wait 300ms before making the API request
    const timer = setTimeout(async () => {
      const controller = new AbortController();

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/products?q=${encodeURIComponent(searchText)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to search products");
        }

        const data = await response.json();

        setProducts((data.products || []).slice(0, 5));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to search products");
          setProducts([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="relative w-full max-w-sm">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search gadgets..."
        className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
      />

      {search.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-lg border border-slate-200 bg-white shadow-lg">

          {loading && (
            <p className="p-4 text-sm text-slate-500">
              Searching products...
            </p>
          )}

          {!loading && error && (
            <p className="p-4 text-sm text-red-500">
              {error}
            </p>
          )}

          {!loading && !error && products.length === 0 && (
            <p className="p-4 text-sm text-slate-500">
              No products found.
            </p>
          )}

          {!loading && !error && products.length > 0 && (
            <ul>
              {products.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.id}`}
                    onClick={() => setSearch("")}
                    className="block border-b border-slate-100 px-4 py-3 hover:bg-slate-50"
                  >
                    <p className="font-medium text-slate-800">
                      {product.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      {product.category}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

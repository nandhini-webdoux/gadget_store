
"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const categories = [
  "Phones",
  "Laptops",
  "Audio",
  "Wearables",
  "Accessories",
];

export default function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(
    searchParams.get("category") || ""
  );

  const [minPrice, setMinPrice] = useState(
    searchParams.get("minPrice") || ""
  );

  const [maxPrice, setMaxPrice] = useState(
    searchParams.get("maxPrice") || ""
  );

  function applyFilters() {
    const params = new URLSearchParams(searchParams.toString());

    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }

    if (minPrice) {
      params.set("minPrice", minPrice);
    } else {
      params.delete("minPrice");
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice);
    } else {
      params.delete("maxPrice");
    }

    router.push(`${pathname}?${params.toString()}`);
  }

  function resetFilters() {
    setCategory("");
    setMinPrice("");
    setMaxPrice("");

    const params = new URLSearchParams(searchParams.toString());

    params.delete("category");
    params.delete("minPrice");
    params.delete("maxPrice");

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <aside className="w-full rounded-xl border bg-white p-5 shadow-sm lg:w-72 lg:shrink-0">
      <h2 className="mb-5 text-xl font-bold">Filters</h2>

      {/* Category Filter */}
      <div className="border-b pb-5">
        <h3 className="mb-3 font-semibold">Categories</h3>

        <div className="space-y-3">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={category === ""}
              onChange={() => setCategory("")}
            />
            All Categories
          </label>

          {categories.map((item) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-2"
            >
              <input
                type="checkbox"
                checked={category === item}
                onChange={() =>
                  setCategory(category === item ? "" : item)
                }
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="border-b py-5">
        <h3 className="mb-3 font-semibold">Price Range</h3>

        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min ₹"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-1/2 rounded-lg border p-2"
          />

          <input
            type="number"
            placeholder="Max ₹"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-1/2 rounded-lg border p-2"
          />
        </div>
      </div>

      {/* Buttons */}
      <button
        onClick={applyFilters}
        className="mt-5 w-full rounded-lg bg-slate-900 p-3 text-white hover:bg-slate-700"
      >
        Apply Filters
      </button>

      <button
        onClick={resetFilters}
        className="mt-3 w-full rounded-lg border p-3 hover:bg-gray-100"
      >
        Reset Filters
      </button>
    </aside>
  );
}

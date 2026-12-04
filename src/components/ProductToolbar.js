
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
} from "lucide-react";

const categories = [
  "All",
  "Phones",
  "Laptops",
  "Audio",
  "Wearables",
  "Accessories",
];

export default function ProductToolbar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("q") || "");

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [minPrice, setMinPrice] = useState(
    searchParams.get("minPrice") || ""
  );

  const [maxPrice, setMaxPrice] = useState(
    searchParams.get("maxPrice") || ""
  );

  const [sort, setSort] = useState(
    searchParams.get("sort") || "recommended"
  );

  const [showFilters, setShowFilters] = useState(false);

  // Update URL without removing existing filters.
  function updateURL(values) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(values).forEach(([key, value]) => {
      if (value && value !== "All" && value !== "recommended") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const queryString = params.toString();

    router.replace(
      queryString ? `/products?${queryString}` : "/products"
    );
  }

  // Search after user stops typing for 300ms.
  useEffect(() => {
    const timer = setTimeout(() => {
      updateURL({ q: search });
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Apply category and price filters.
  function applyFilters() {
    updateURL({
      q: search,
      category,
      minPrice,
      maxPrice,
      sort,
    });

    setShowFilters(false);
  }

  // Clear all filters.
  function clearFilters() {
    setSearch("");
    setCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSort("recommended");
    setShowFilters(false);

    router.replace("/products");
  }

  // Sort immediately without clicking Apply Filters.
  function handleSortChange(value) {
    setSort(value);

    // Update only sorting.
    // Existing applied category and price filters remain unchanged.
    updateURL({
      sort: value,
    });
  }

  return (
    <div className="relative mt-8">

      {/* Search, Filter and Sort */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">

        {/* Search */}
        <div className="flex h-12 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 shadow-sm">

          <span className="text-xl text-slate-500">⌕</span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search gadgets..."
            className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
          />

        </div>

        {/* Filter Button */}
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className={`flex h-12 min-w-32 shrink-0 items-center justify-center gap-3 rounded-xl border px-5 font-semibold transition ${
            showFilters
              ? "border-blue-600 bg-blue-50 text-blue-600"
              : "border-slate-200 bg-white text-slate-800 hover:border-blue-500"
          }`}
        >

          <SlidersHorizontal
            size={18}
            className="shrink-0"
          />

          <span className="leading-none">Filter</span>

          {showFilters ? (
            <ChevronUp size={17} className="shrink-0" />
          ) : (
            <ChevronDown size={17} className="shrink-0" />
          )}

        </button>

        {/* Sort Dropdown */}
        <div className="relative h-12 shrink-0">

          <ArrowUpDown
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-600"
          />

          <select
            value={sort}
            onChange={(e) => handleSortChange(e.target.value)}
            className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-11 pr-11 text-sm font-semibold text-slate-800 outline-none transition hover:border-blue-500 focus:border-blue-500"
          >
            <option value="recommended">
              Sort: Recommended
            </option>

            <option value="price-asc">
              Price: Low to High
            </option>

            <option value="price-desc">
              Price: High to Low
            </option>

            <option value="name-asc">
              Name: A to Z
            </option>
          </select>

          <ChevronDown
            size={17}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
          />

        </div>

      </div>

      {/* Filter Popup */}
      {showFilters && (
        <div className="absolute right-0 top-16 z-50 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">

          {/* Popup Header */}
          <div className="mb-5 flex items-center justify-between">

            <h2 className="text-xl font-bold text-slate-900">
              Filter Products
            </h2>

            <button
              type="button"
              onClick={() => setShowFilters(false)}
              className="text-2xl text-slate-500 hover:text-slate-900"
              aria-label="Close filters"
            >
              ×
            </button>

          </div>

          {/* Category Filter */}
          <div className="border-t border-slate-100 pt-5">

            <h3 className="mb-3 font-semibold text-slate-800">
              Category
            </h3>

            <div className="flex flex-wrap gap-2">

              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    category === item
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-500"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>

          </div>

          {/* Price Range Filter */}
          <div className="mt-6 border-t border-slate-100 pt-5">

            <h3 className="mb-3 font-semibold text-slate-800">
              Price Range
            </h3>

            <div className="flex items-center gap-3">

              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="₹ Min"
                className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-blue-500"
              />

              <span className="text-slate-500">–</span>

              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="₹ Max"
                className="w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-blue-500"
              />

            </div>

          </div>

          {/* Sort Filter */}
          <div className="mt-6 border-t border-slate-100 pt-5">

            <h3 className="mb-3 font-semibold text-slate-800">
              Sort By
            </h3>

            <select
              value={sort}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-blue-500"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>

          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex gap-3 border-t border-slate-100 pt-5">

            <button
              type="button"
              onClick={clearFilters}
              className="flex-1 rounded-lg border border-slate-200 px-4 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Clear Filters
            </button>

            <button
              type="button"
              onClick={applyFilters}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Apply Filters
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

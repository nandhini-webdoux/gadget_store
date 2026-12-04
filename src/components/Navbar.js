
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LiveSearch from "./LiveSearch";

export default function Navbar() {
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const navLinkClass = (path) =>
    `px-4 py-2 rounded-lg transition-colors duration-200 whitespace-nowrap ${
      pathname === path
        ? "bg-blue-500 text-white"
        : "text-gray-200 hover:bg-blue-500 hover:text-white"
    }`;

  return (
    <nav className="bg-slate-900 text-white shadow-md relative z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-8">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-white whitespace-nowrap"
        >
          Gadget Store
        </Link>

        {/* Search Bar */}
        <div className="flex-1 flex justify-center min-w-0">
          <div className="w-full max-w-md">
            <LiveSearch />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-2">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>

          <Link href="/products" className={navLinkClass("/products")}>
            Products
          </Link>

          <Link
            href="/new-arrivals"
            className={navLinkClass("/new-arrivals")}
          >
            New Arrivals
          </Link>
        </div>

        {/* Cart and Profile */}
        <div className="flex items-center gap-4">

          {/* Cart Icon */}
          <Link
            href="/cart"
            title="My Cart"
            className="relative rounded-lg p-2 text-gray-200 transition hover:bg-blue-500 hover:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </Link>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              title="My Account"
              aria-expanded={profileOpen}
              className="rounded-lg p-2 text-gray-200 transition hover:bg-blue-500 hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21a7 7 0 0 1 14 0" />
              </svg>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-3 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 text-slate-800 shadow-xl">

                <Link
                  href="/orders"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-3 text-sm hover:bg-slate-100"
                >
                  My Orders
                </Link>

                <div className="border-t border-slate-100" />

                <form action="/logout" method="POST">
                  <button
                    type="submit"
                    className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </form>

              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}

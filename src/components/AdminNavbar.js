
"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/login/actions";

export default function AdminNavbar({ admin }) {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const profileRef = useRef(null);

  // Active navigation styling
  const navLinkClass = (path) => {
    const isActive =
      path === "/admin"
        ? pathname === path
        : pathname === path || pathname.startsWith(`${path}/`);

    return `rounded-lg px-4 py-2 transition-colors duration-200 ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-600 hover:bg-blue-100 hover:text-blue-700"
    }`;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/admin" className="text-2xl font-bold text-slate-900">
          Gadget<span className="text-blue-600">Store.</span>
          <span className="ml-2 rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">
            ADMIN
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-3 text-sm font-medium">
          <Link href="/admin" className={navLinkClass("/admin")}>
            Dashboard
          </Link>

          <Link
            href="/admin/products"
            className={navLinkClass("/admin/products")}
          >
            Manage Products
          </Link>

          <Link
            href="/products/new"
            className={navLinkClass("/products/new")}
          >
            Add Product
          </Link>

          <Link
            href="/admin/order"
            className={navLinkClass("/admin/order")}
          >
            Orders
          </Link>

          <Link
            href="/admin/users"
            className={navLinkClass("/admin/users")}
          >
            Users
          </Link>
        </nav>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>

          {/* Profile Icon */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-blue-100 hover:text-blue-700"
            aria-label="Admin profile"
            aria-expanded={isOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21a7 7 0 0 1 14 0" />
            </svg>
          </button>

          {/* Dropdown Content */}
          {isOpen && (
            <div className="absolute right-0 z-50 mt-3 w-60 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">

              {/* Admin Details */}
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="font-semibold text-slate-900">
                  {admin?.name || "Administrator"}
                </p>

                <p className="mt-1 truncate text-xs text-slate-500">
                  {admin?.email}
                </p>

                <p className="mt-2 text-xs font-medium text-blue-600">
                  Administrator
                </p>
              </div>

              {/* Logout */}
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <span>↪</span>
                  Logout
                </button>
              </form>

            </div>
          )}
        </div>

      </div>
    </header>
  );
}

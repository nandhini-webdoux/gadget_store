
"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function ConditionalNavbar() {
  const pathname = usePathname();

  const hideNavbar =
    ["/login", "/signup", "/products/new"].includes(pathname) ||
    pathname.startsWith("/admin");

  if (hideNavbar) return null;

  return <Navbar />;
}

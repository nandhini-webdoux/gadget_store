
import { requireAdmin } from "@/lib/admin";
import AdminNavbar from "@/components/AdminNavbar";

export default async function AdminLayout({ children }) {
  const admin = await requireAdmin();

  return (
    <>
      <AdminNavbar admin={admin} />
      {children}
    </>
  );
}


import AddProductForm from "@/components/AddProductForm";
import AdminNavbar from "@/components/AdminNavbar";
import { requireAdmin } from "@/lib/admin";

export const metadata = {
  title: "Add Product",
  description: "Add a new gadget to the store.",
};

export default async function AddProductPage() {
  const admin = await requireAdmin();

  return (
    <>
      {/* Admin Navbar */}
      <AdminNavbar admin={admin} />

      {/* Add Product Content */}
      <section className="min-h-screen bg-slate-50 px-5 py-12">
        <div className="mx-auto mb-8 max-w-2xl">
          <h1 className="text-3xl font-bold text-slate-900">
            Add New Product
          </h1>

          <p className="mt-2 text-slate-600">
            Enter the product details below to add it to your store.
          </p>
        </div>

        <AddProductForm />
      </section>
    </>
  );
}

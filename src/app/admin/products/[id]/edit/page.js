
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import EditProductForm from "@/components/EditProductForm";

export const metadata = {
  title: "Edit Product | Gadget Store",
  description: "Update your store product details.",
};

export default async function EditProductPage({ params }) {
  await requireAdmin();

  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/admin/products"
          className="text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          ← Back to Products
        </Link>

        <div className="mb-8 mt-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Admin / Products / Edit
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Edit Product
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Update the details of {product.name}.
          </p>
        </div>

        <EditProductForm
          product={{
            id: product.id,
            name: product.name,
            brand: product.brand,
            category: product.category,
            price: product.price,
            stock: product.stock,
            description: product.description,
            imageUrl: product.imageUrl,
          }}
        />
      </div>
    </main>
  );
}


import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export const metadata = {
  title: "Admin Dashboard | Gadget Store",
};

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default async function AdminDashboard() {
  const admin = await requireAdmin();

  const [
    totalProducts,
    totalUsers,
    lowStockProducts,
    recentProducts,
    lowStockList,
  ] = await Promise.all([
    prisma.product.count(),

    prisma.user.count(),

    prisma.product.count({
      where: { stock: { lte: 5 } },
    }),

    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),

    prisma.product.findMany({
      where: { stock: { lte: 5 } },
      orderBy: { stock: "asc" },
      take: 4,
    }),
  ]);

  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      description: "Products available in store",
      icon: "📦",
      color: "bg-blue-50",
    },
    {
      title: "Total Customers",
      value: totalUsers,
      description: "Registered accounts",
      icon: "👥",
      color: "bg-purple-50",
    },
    {
      title: "Low Stock Products",
      value: lowStockProducts,
      description: "Products need attention",
      icon: "⚠️",
      color: "bg-orange-50",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">

      {/* Dashboard Content */}
      <div className="mx-auto max-w-7xl space-y-8 px-5 py-9 lg:px-8">

        {/* Welcome Section */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Welcome back, {admin.name}!
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your store and monitor your business performance.
            </p>
          </div>

          <Link
            href="/products/new"
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            + Add New Product
          </Link>
        </section>

        {/* Statistics Cards */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${stat.color}`}
                >
                  {stat.icon}
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>

              <p className="mt-2 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          ))}
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">
            Quick Actions
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">

            {/* Add Product */}
            <Link
              href="/products/new"
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">＋</span>

                <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                  →
                </span>
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                Add New Product
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Add a new gadget with product details and images.
              </p>
            </Link>

            {/* Manage Products */}
            <Link
              href="/admin/products"
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">▣</span>

                <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                  →
                </span>
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                Manage Products
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                View, edit and delete your existing products.
              </p>
            </Link>

          </div>
        </section>

        {/* Recent Products */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Products
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Recently added products in your store.
              </p>
            </div>

            <Link
              href="/admin/products"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Stock</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {recentProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="whitespace-nowrap px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {product.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {product.brand}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                      {product.category}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 font-medium">
                      {formatPrice(product.price)}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          product.stock <= 5
                            ? "bg-red-50 text-red-600"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        {product.stock} units
                      </span>
                    </td>
                  </tr>
                ))}

                {recentProducts.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      No products available.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </section>

        {/* Low Stock Alerts */}
        <section className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Low Stock Alerts
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Products that need inventory attention.
              </p>
            </div>

            <span className="rounded-full bg-orange-50 px-3 py-2 text-xs font-bold text-orange-600">
              {lowStockProducts} Alerts
            </span>
          </div>

          <div className="space-y-3">
            {lowStockList.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {product.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {product.category}
                  </p>
                </div>

                <span className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600">
                  {product.stock} left
                </span>
              </div>
            ))}

            {lowStockList.length === 0 && (
              <p className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
                All products have sufficient stock.
              </p>
            )}
          </div>
        </section>

        {/* Dashboard Footer */}
        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          Gadget Store Admin Panel © 2026
        </footer>

      </div>
    </main>
  );
}


import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default async function AdminOrdersPage() {
  await requireAdmin();

  const orders = await prisma.order.findMany({
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      items: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const totalRevenue = orders.reduce(
    (total, order) => total + order.totalAmount,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Admin / Orders
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Customer Orders
          </h1>

          <p className="mt-2 text-slate-500">
            View all orders placed by your customers.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Total Orders</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {orders.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Total Revenue</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {formatPrice(totalRevenue)}
            </h2>
          </div>
        </div>

        {/* Orders Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

          <div className="border-b border-slate-100 px-6 py-5">
            <h2 className="text-lg font-bold text-slate-900">
              All Orders
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Recent customer purchases.
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="py-16 text-center">
              <h3 className="text-lg font-semibold text-slate-800">
                No orders yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Customer orders will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">

                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Items</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-5 font-semibold text-blue-600">
                        {order.orderNumber}
                      </td>

                      <td className="px-6 py-5">
                        <p className="font-semibold text-slate-800">
                          {order.customerName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {order.user.email}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-slate-600">
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </td>

                      <td className="px-6 py-5 text-slate-600">
                        {order.items.reduce(
                          (total, item) => total + item.quantity,
                          0
                        )}
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 font-semibold text-slate-900">
                        {formatPrice(order.totalAmount)}
                      </td>

                      <td className="px-6 py-5 text-right">
                        <Link
                          href={`/admin/order/${order.id}`}
                          className="inline-block rounded-lg border border-blue-200 px-4 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

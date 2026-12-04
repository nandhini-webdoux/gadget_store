
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailsPage({ params }) {
  await requireAdmin();

  const { id } = await params;
  const orderId = Number(id);

  if (!Number.isInteger(orderId) || orderId <= 0) {
    notFound();
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      items: true,
    },
  });

  if (!order) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/admin/order"
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              ← Back to Orders
            </Link>

            <h1 className="mt-3 text-3xl font-bold text-slate-900">
              Order Details
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Order #{order.orderNumber}
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            Order Information
          </div>
        </div>

        {/* Customer and Order Information */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Customer Details */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Customer Information
            </h2>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-slate-500">Customer Name</p>
                <p className="mt-1 font-medium text-slate-900">
                  {order.customerName}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Email</p>
                <p className="mt-1 font-medium text-slate-900">
                  {order.user.email}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Phone</p>
                <p className="mt-1 font-medium text-slate-900">
                  {order.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Delivery Address
            </h2>

            <div className="space-y-3 text-sm text-slate-700">
              <p>{order.address}</p>
              <p>
                {order.city}, {order.state}
              </p>
              <p>PIN Code: {order.pincode}</p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-sm text-slate-500">Order Date</p>
              <p className="mt-1 font-medium text-slate-900">
                {new Date(order.createdAt).toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>

        {/* Ordered Products */}
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Ordered Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {order.items.length} product line(s) in this order
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Product</th>
                  <th className="px-6 py-4 font-medium">Price</th>
                  <th className="px-6 py-4 font-medium">Quantity</th>
                  <th className="px-6 py-4 text-right font-medium">
                    Subtotal
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {order.items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {item.productName}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      ₹{item.price.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {item.quantity}
                    </td>

                    <td className="px-6 py-4 text-right font-medium text-slate-900">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total */}
          <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-6 py-5">
            <div className="text-right">
              <p className="text-sm text-slate-500">Total Order Amount</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                ₹{order.totalAmount.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

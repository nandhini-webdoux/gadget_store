
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const session = await getSession();

  if (!session?.userId) {
    redirect("/login");
  }

  const user = await prisma.user.findFirst({
    where: {
      id: Number(session.userId),
      isActive: true,
    },
    select: { id: true },
  });

  if (!user) {
    redirect("/login");
  }

  // Get all orders belonging to the logged-in user.
  const orders = await prisma.order.findMany({
    where: {
      userId: user.id,
    },
    include: {
      items: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            My Orders
          </h1>

          <p className="mt-2 text-slate-500">
            View your order history and purchased products.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <div className="mb-4 text-5xl">📦</div>

            <h2 className="text-xl font-bold text-slate-900">
              No Orders Yet
            </h2>

            <p className="mt-2 text-slate-500">
              You haven't placed any orders yet.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-block rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-indigo-600"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                {/* Order Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      Order Number
                    </p>

                    <h2 className="mt-1 font-bold text-indigo-600">
                      {order.orderNumber}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Placed on{" "}
                      {order.createdAt.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-sm text-slate-500">
                      Total Amount
                    </p>

                    <p className="text-xl font-bold text-slate-900">
                      ₹{order.totalAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {/* Ordered Products */}
                <div className="space-y-4 py-5">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4"
                    >
                      <div>
                        <h3 className="font-semibold text-slate-800">
                          {item.productName}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Quantity: {item.quantity}
                        </p>

                        <p className="text-sm text-slate-500">
                          ₹{item.price.toLocaleString("en-IN")} each
                        </p>
                      </div>

                      <p className="shrink-0 font-semibold text-slate-900">
                        ₹
                        {(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Delivery Details */}
                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="font-semibold text-slate-900">
                    Delivery Address
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {order.customerName}
                  </p>

                  <p className="text-sm text-slate-600">
                    {order.address}, {order.city}
                  </p>

                  <p className="text-sm text-slate-600">
                    {order.state} - {order.pincode}
                  </p>

                  <p className="mt-1 text-sm text-slate-600">
                    Phone: {order.phone}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

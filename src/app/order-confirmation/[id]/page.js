
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({ params }) {
  const session = await getSession();

  if (!session?.userId) {
    redirect("/login");
  }

  const { id } = await params;
  const orderId = Number(id);

  if (!Number.isInteger(orderId) || orderId <= 0) {
    notFound();
  }

  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      userId: Number(session.userId),
    },
    include: {
      items: true,
    },
  });

  if (!order) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8">

        <div className="text-center">
          <div className="text-5xl text-green-600">✓</div>

          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Order Placed Successfully!
          </h1>

          <p className="mt-2 text-slate-500">
            Thank you for shopping with Gadget Store.
          </p>

          <p className="mt-5 text-sm text-slate-500">
            Your Order Number
          </p>

          <p className="font-bold text-indigo-600">
            {order.orderNumber}
          </p>
        </div>

        <div className="my-7 border-t border-slate-200" />

        <h2 className="text-lg font-bold text-slate-900">
          Order Details
        </h2>

        <div className="mt-4 space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between gap-4">
              <div>
                <p className="font-semibold text-slate-800">
                  {item.productName}
                </p>
                <p className="text-sm text-slate-500">
                  Quantity: {item.quantity}
                </p>
              </div>

              <p className="font-semibold">
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between border-t border-slate-200 pt-5">
          <span className="font-bold">Total Amount</span>
          <span className="text-xl font-bold">
            ₹{order.totalAmount.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="mt-6 rounded-xl bg-slate-50 p-5">
          <h2 className="font-bold">Delivery Address</h2>

          <p className="mt-3 text-sm font-medium">
            {order.customerName}
          </p>

          <p className="text-sm text-slate-600">
            {order.address}
          </p>

          <p className="text-sm text-slate-600">
            {order.city}, {order.state} - {order.pincode}
          </p>

          <p className="text-sm text-slate-600">
            Phone: {order.phone}
          </p>
        </div>

        <Link
          href="/products"
          className="mt-7 block rounded-xl bg-slate-900 px-5 py-3 text-center font-semibold text-white hover:bg-indigo-600"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

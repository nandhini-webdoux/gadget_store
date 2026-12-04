import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import CartItemActions from "@/components/CartItemActions";
export const dynamic = "force-dynamic";

export default async function CartPage() {
  const session = await getSession();

  if (!session?.userId) {
    redirect("/login?from=/cart");
  }

  const user = await prisma.user.findUnique({
    where: { id: Number(session.userId) },
    select: { id: true, isActive: true },
  });

  if (!user || !user.isActive) {
    redirect("/login");
  }

  const cartItems = await prisma.cartItem.findMany({
    where: { userId: user.id },
    include: {
      product: true,
    },
    orderBy: {
      id: "desc",
    },
  });

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const grandTotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            My Shopping Cart
          </h1>
          <p className="mt-2 text-slate-500">
            You have {totalItems} item(s) in your cart.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <div className="mb-4 text-5xl">🛒</div>
            <h2 className="text-xl font-bold text-slate-900">
              Your cart is empty
            </h2>
            <p className="mt-2 text-slate-500">
              Explore our products and add something you like.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-block rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-600"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-xl bg-slate-50 p-3 sm:w-28">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {item.product.brand}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                      {item.product.name}
                    </h2>
                    <CartItemActions
                     itemId={item.id}
                     quantity={item.quantity}
                     stock={item.product.stock}
                    />
                  </div>

                  <div className="sm:text-right">
                    <p className="text-lg font-bold text-slate-900">
                      ₹
                      {(
                        item.product.price * item.quantity
                      ).toLocaleString("en-IN")}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      ₹{item.product.price.toLocaleString("en-IN")} each
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900">
                Order Summary
              </h2>

              <div className="mt-5 flex justify-between text-sm text-slate-600">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="mt-4 flex justify-between border-t border-slate-100 pt-4">
                <span className="font-semibold text-slate-800">
                  Grand Total
                </span>
                <span className="text-xl font-bold text-slate-900">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-6 block w-full rounded-xl bg-slate-900 px-4 py-3 text-center font-semibold text-white transition hover:bg-indigo-600"
              >
              Proceed to Checkout
              </Link>

              <Link
                href="/products"
                className="mt-4 block text-center text-sm font-medium text-indigo-600 hover:underline"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
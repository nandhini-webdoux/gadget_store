
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import CheckoutForm from "./CheckoutForm";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const session = await getSession();

  if (!session?.userId) {
    redirect("/login?from=/checkout");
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

  const cartItems = await prisma.cartItem.findMany({
    where: { userId: user.id },
    include: { product: true },
    orderBy: { id: "desc" },
  });

  if (cartItems.length === 0) {
    redirect("/cart");
  }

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
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600">
            GADGET STORE
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Checkout
          </h1>

          <p className="mt-2 text-slate-500">
            Review your order and enter your delivery details.
          </p>
        </div>

        <CheckoutForm
          cartItems={cartItems}
          totalItems={totalItems}
          grandTotal={grandTotal}
        />
      </div>
    </main>
  );
}

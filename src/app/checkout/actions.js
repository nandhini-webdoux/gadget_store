
"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function placeOrder(prevState, formData) {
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

  const customerName = String(formData.get("customerName") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const state = String(formData.get("state") || "").trim();
  const pincode = String(formData.get("pincode") || "").trim();

  if (
    !customerName ||
    !phone ||
    !address ||
    !city ||
    !state ||
    !pincode
  ) {
    return { error: "Please fill in all delivery details." };
  }

  if (!/^\d{10}$/.test(phone)) {
    return { error: "Enter a valid 10-digit phone number." };
  }

  if (!/^\d{6}$/.test(pincode)) {
    return { error: "Enter a valid 6-digit pincode." };
  }

  let orderId;

  try {
    const order = await prisma.$transaction(async (tx) => {
      const cartItems = await tx.cartItem.findMany({
        where: { userId: user.id },
        include: { product: true },
      });

      if (cartItems.length === 0) {
        throw new Error("Your cart is empty.");
      }

      // Calculate the total using database prices.
      const totalAmount = cartItems.reduce(
        (total, item) =>
          total + item.product.price * item.quantity,
        0
      );

      // Check and reduce stock for every product.
      for (const item of cartItems) {
        const stockUpdate = await tx.product.updateMany({
          where: {
            id: item.productId,
            stock: { gte: item.quantity },
          },
          data: {
            stock: { decrement: item.quantity },
          },
        });

        if (stockUpdate.count !== 1) {
          throw new Error(
            `${item.product.name} does not have enough stock. Please update your cart.`
          );
        }
      }

      const orderNumber =
        `GS-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          userId: user.id,
          customerName,
          phone,
          address,
          city,
          state,
          pincode,
          totalAmount,
          items: {
            create: cartItems.map((item) => ({
              productId: item.productId,
              productName: item.product.name,
              price: item.product.price,
              quantity: item.quantity,
            })),
          },
        },
      });

      // Clear the cart only after the order is created.
      await tx.cartItem.deleteMany({
        where: { userId: user.id },
      });

      return newOrder;
    });

    orderId = order.id;
  } catch (error) {
    console.error("Place order error:", error);

    return {
      error: error.message || "Unable to place your order. Please try again.",
    };
  }

  revalidatePath("/cart");
  revalidatePath("/products");

  redirect(`/order-confirmation/${orderId}`);
}

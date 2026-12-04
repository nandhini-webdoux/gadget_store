
"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function getActiveUser() {
  const session = await getSession();

  if (!session?.userId) return null;

  return prisma.user.findFirst({
    where: {
      id: Number(session.userId),
      isActive: true,
    },
    select: { id: true },
  });
}

// Add product to cart
export async function addToCart(productId) {
  try {
    const user = await getActiveUser();

    if (!user) {
      return {
        success: false,
        message: "Please login to add products.",
        redirect: "/login",
      };
    }

    const id = Number(productId);

    if (!Number.isInteger(id) || id <= 0) {
      return { success: false, message: "Invalid product." };
    }

    const product = await prisma.product.findUnique({
      where: { id },
      select: { id: true, stock: true },
    });

    if (!product || product.stock <= 0) {
      return { success: false, message: "Product is out of stock." };
    }

    const existingItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId: {
          userId: user.id,
          productId: id,
        },
      },
    });

    if (existingItem && existingItem.quantity >= product.stock) {
      return {
        success: false,
        message: "Available stock limit reached.",
      };
    }

    await prisma.cartItem.upsert({
      where: {
        userId_productId: {
          userId: user.id,
          productId: id,
        },
      },
      update: {
        quantity: { increment: 1 },
      },
      create: {
        userId: user.id,
        productId: id,
        quantity: 1,
      },
    });

    revalidatePath("/cart");

    return { success: true, message: "Product added to cart!" };
  } catch (error) {
    console.error("Add to cart error:", error);
    return { success: false, message: "Unable to add product." };
  }
}

// Increase or decrease quantity
export async function updateCartQuantity(cartItemId, change) {
  try {
    const user = await getActiveUser();

    if (!user) {
      return { success: false, message: "Please login." };
    }

    const id = Number(cartItemId);

    if (!Number.isInteger(id) || id <= 0 || ![1, -1].includes(change)) {
      return { success: false, message: "Invalid request." };
    }

    const item = await prisma.cartItem.findFirst({
      where: {
        id,
        userId: user.id,
      },
      include: { product: true },
    });

    if (!item) {
      return { success: false, message: "Cart item not found." };
    }

    const newQuantity = item.quantity + change;

    if (newQuantity <= 0) {
      await prisma.cartItem.delete({
        where: { id: item.id },
      });
    } else if (newQuantity > item.product.stock) {
      return {
        success: false,
        message: "Available stock limit reached.",
      };
    } else {
      await prisma.cartItem.update({
        where: { id: item.id },
        data: { quantity: newQuantity },
      });
    }

    revalidatePath("/cart");
    return { success: true };
  } catch (error) {
    console.error("Update cart error:", error);
    return { success: false, message: "Unable to update quantity." };
  }
}

// Remove product from cart
export async function removeCartItem(cartItemId) {
  try {
    const user = await getActiveUser();

    if (!user) {
      return { success: false, message: "Please login." };
    }

    const id = Number(cartItemId);

    if (!Number.isInteger(id) || id <= 0) {
      return { success: false, message: "Invalid cart item." };
    }

    await prisma.cartItem.deleteMany({
      where: {
        id,
        userId: user.id,
      },
    });

    revalidatePath("/cart");
    return { success: true };
  } catch (error) {
    console.error("Remove cart error:", error);
    return { success: false, message: "Unable to remove product." };
  }
}

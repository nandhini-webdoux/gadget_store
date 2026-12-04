
"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidatePath } from "next/cache";

export async function deleteProduct(productId) {
  await requireAdmin();

  try {
    const id = Number(productId);

    if (!Number.isInteger(id) || id <= 0) {
      return {
        success: false,
        message: "Invalid product ID.",
      };
    }

    const product = await prisma.product.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!product) {
      return {
        success: false,
        message: "Product not found.",
      };
    }

    await prisma.product.delete({
      where: { id },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/products");
    revalidatePath("/products");

    return {
      success: true,
      message: "Product deleted successfully.",
    };
  } catch (error) {
    console.error("Delete product error:", error);

    return {
      success: false,
      message: "Unable to delete this product.",
    };
  }
}


"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidatePath } from "next/cache";

const allowedCategories = [
  "Phones",
  "Laptops",
  "Audio",
  "Wearables",
  "Accessories",
];

export async function updateProduct(productId, formData) {
  await requireAdmin();

  try {
    const id = Number(productId);

    if (!Number.isInteger(id) || id <= 0) {
      return {
        success: false,
        message: "Invalid product ID.",
      };
    }

    const {
      name,
      brand,
      category,
      price,
      stock,
      description,
      image,
    } = formData;

    if (
      !name?.trim() ||
      name.trim().length < 3 ||
      !brand?.trim() ||
      !allowedCategories.includes(category) ||
      !description?.trim() ||
      !image?.trim()
    ) {
      return {
        success: false,
        message: "Please enter valid product details.",
      };
    }

    const productPrice = Number(price);
    const productStock = Number(stock);

    if (
      !Number.isFinite(productPrice) ||
      productPrice <= 0 ||
      !Number.isInteger(productStock) ||
      productStock < 0
    ) {
      return {
        success: false,
        message: "Enter a valid price and stock quantity.",
      };
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!existingProduct) {
      return {
        success: false,
        message: "Product not found.",
      };
    }

    await prisma.product.update({
      where: { id },
      data: {
        name: name.trim(),
        brand: brand.trim(),
        category,
        price: productPrice,
        stock: productStock,
        description: description.trim(),
        imageUrl: image.trim(),
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${id}/edit`);
    revalidatePath("/products");

    return {
      success: true,
      message: "Product updated successfully!",
    };
  } catch (error) {
    console.error("Update product error:", error);

    return {
      success: false,
      message: "Failed to update product. Please try again.",
    };
  }
}

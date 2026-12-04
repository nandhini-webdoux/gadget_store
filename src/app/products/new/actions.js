
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";

const allowedCategories = [
  "Phones",
  "Laptops",
  "Audio",
  "Wearables",
  "Accessories",
];

export async function createProduct(formData) {
  // Only admins can create products.
  // Keep this outside try/catch so redirects work correctly.
  await requireAdmin();

  try {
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

    await prisma.product.create({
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

    revalidatePath("/products");
    revalidatePath("/admin");
    revalidatePath("/admin/products");

    return {
      success: true,
      message: "Product added successfully!",
    };
  } catch (error) {
    console.error("Create product error:", error);

    return {
      success: false,
      message: "Failed to add product. Please try again.",
    };
  }
}

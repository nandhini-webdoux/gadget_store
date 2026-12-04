
"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";
import { revalidatePath } from "next/cache";

export async function toggleUserStatus(userId) {
  await requireAdmin();

  const id = Number(userId);

  if (!Number.isInteger(id) || id <= 0) {
    return { success: false, message: "Invalid user." };
  }

  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, role: true, isActive: true },
  });

  if (!user || user.role === "ADMIN") {
    return {
      success: false,
      message: "This account cannot be changed.",
    };
  }

  await prisma.user.update({
    where: { id },
    data: { isActive: !user.isActive },
  });

  revalidatePath("/admin/users");

  return {
    success: true,
    message: user.isActive
      ? "User deactivated."
      : "User activated.",
  };
}

export async function deleteUser(userId) {
  await requireAdmin();

  const id = Number(userId);

  if (!Number.isInteger(id) || id <= 0) {
    return { success: false, message: "Invalid user." };
  }

  const result = await prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id },
      select: { id: true, role: true },
    });

    if (!user || user.role === "ADMIN") {
      return {
        success: false,
        message: "This account cannot be deleted.",
      };
    }

    // Check whether this user has placed orders
    const orderCount = await tx.order.count({
      where: { userId: id },
    });

    if (orderCount > 0) {
      // Preserve order history by deactivating the account
      await tx.user.update({
        where: { id },
        data: { isActive: false },
      });

      return {
        success: true,
        message:
          "This user has existing orders. The account has been deactivated instead.",
      };
    }

    // Remove cart items before deleting the user
    await tx.cartItem.deleteMany({
      where: { userId: id },
    });

    // Permanently delete user if there are no orders
    await tx.user.delete({
      where: { id },
    });

    return {
      success: true,
      message: "User deleted successfully.",
    };
  });

  if (result.success) {
    revalidatePath("/admin/users");
    revalidatePath("/admin");
  }

  return result;
}

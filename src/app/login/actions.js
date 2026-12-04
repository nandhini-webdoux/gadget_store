
"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyPassword, createSession, destroySession } from "@/lib/auth";

export async function loginAction(previousState, formData) {
  const email = formData.get("email")?.trim().toLowerCase();
  const password = formData.get("password");

  const errors = {};

  if (!email) {
    errors.email = "Email is required";
  }

  if (!password) {
    errors.password = "Password is required";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors, message: "" };
  }

  let redirectTo = "/";

  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return {
        success: false,
        errors: {},
        message: "Invalid email or password",
      };
    }

    if (!user.isActive) {
      return {
        success: false,
        errors: {},
        message: "Your account is inactive. Please contact the administrator.",
      };
    }

    await createSession({
      id: user.id,
      role: user.role,
    });

    // Redirect based on user role
    if (user.role === "ADMIN") {
      redirectTo = "/admin";
    } else {
      redirectTo = "/";
    }

  } catch (error) {
    // Next.js redirect throws internally, so don't catch redirect signals.
    if (error?.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }

    console.error("Login error:", error);

    return {
      success: false,
      errors: {},
      message: "Something went wrong. Please try again.",
    };
  }

  redirect(redirectTo);
}
export async function logoutAction() {
  await destroySession();
  redirect("/login");
}
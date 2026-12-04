
"use server";

import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";

export async function signupAction(previousState, formData) {
  const name = formData.get("name")?.trim();
  const email = formData.get("email")?.trim().toLowerCase();
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  const errors = {};

  // 1. Validate name
  if (!name || name.length < 3) {
    errors.name = "Name must contain at least 3 characters.";
  }

  // 2. Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailPattern.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  // 3. Validate password
  if (
    typeof password !== "string" ||
    password.length < 8 ||
    !/[A-Za-z]/.test(password) ||
    !/[0-9]/.test(password)
  ) {
    errors.password =
      "Password must be at least 8 characters and contain a letter and a number.";
  }

  // 4. Confirm password
  if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
      message: "Please correct the errors.",
    };
  }

  try {
    // 5. Check whether email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return {
        success: false,
        errors: {
          email: "This email is already registered.",
        },
        message: "Please use another email.",
      };
    }

    // 6. Hash the password
    const passwordHash = await hashPassword(password);

    // 7. Save user in PostgreSQL
    await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "USER",
      },
    });

    return {
      success: true,
      errors: {},
      message: "Account created successfully! Please log in.",
    };
  } catch (error) {
    console.error("Signup error:", error);

    return {
      success: false,
      errors: {},
      message: "Something went wrong. Please try again.",
    };
  }
}

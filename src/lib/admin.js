
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function requireAdmin() {
  const session = await getSession();

  if (!session?.userId) {
    redirect("/login?from=/admin");
  }

  const user = await prisma.user.findUnique({
    where: {
      id: Number(session.userId),
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  if (!user || user.role !== "ADMIN") {
    redirect("/");
  }

  return user;
}

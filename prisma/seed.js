
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";
import bcrypt from "bcryptjs";
import products from "../src/data/products.js";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. Create the default admin account
  const hashedPassword = await bcrypt.hash("Admin@123", 12);

  await prisma.user.upsert({
    where: {
      email: "admin@gadgetstore.com",
    },
    update: {},
    create: {
      name: "Admin",
      email: "admin@gadgetstore.com",
      passwordHash: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("Admin account created or already exists!");

  // 2. Insert or update products
  for (const product of products) {
    const data = {
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      rating: product.rating,
      stock: product.stock,
      description: product.description,
      imageUrl: product.image,
      featured: product.featured,
    };

    const existing = await prisma.product.findFirst({
      where: { name: product.name },
    });

    if (existing) {
      await prisma.product.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await prisma.product.create({ data });
    }
  }

  console.log(`${products.length} products upserted successfully!`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

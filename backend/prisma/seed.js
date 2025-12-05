// This is your Prisma seed file
// You can use it to populate your database with initial data

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Supprimer les utilisateurs existants
  await prisma.user.deleteMany({});

  // Créer des utilisateurs de test
  const hashedPassword = await bcrypt.hash("password123", 10);

  const user1 = await prisma.user.create({
    data: {
      email: "teacher@example.com",
      firstname: "Marie",
      lastname: "Dupont",
      password: hashedPassword,
      role: "TEACHER",
      isProprietary: true,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: "student@example.com",
      firstname: "Jean",
      lastname: "Martin",
      password: hashedPassword,
      role: "STUDENT",
      isProprietary: false,
    },
  });

  const user3 = await prisma.user.create({
    data: {
      email: "admin@example.com",
      firstname: "Admin",
      lastname: "User",
      password: hashedPassword,
      role: "ADMIN",
      isProprietary: true,
    },
  });

  console.log("✅ Seeding complete!");
  console.log("Users created:");
  console.log(`  - ${user1.email} (${user1.role})`);
  console.log(`  - ${user2.email} (${user2.role})`);
  console.log(`  - ${user3.email} (${user3.role})`);
  console.log("\n🔐 Password for all test users: password123");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

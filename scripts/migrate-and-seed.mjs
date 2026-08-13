import { execSync } from 'child_process';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

async function main() {
  console.log("Starting deployment setup...");

  // 1. Run migrations / push schema
  try {
    console.log("Pushing database schema...");
    execSync('npx prisma db push --accept-data-loss', { stdio: 'inherit' });
    console.log("Database schema pushed successfully.");
  } catch (error) {
    console.error("Failed to push database schema:", error);
    process.exit(1);
  }

  // 2. Seed database
  const prisma = new PrismaClient();
  try {
    console.log("Seeding database...");
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@admin.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin';
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await prisma.user.upsert({
      where: { email: adminEmail },
      update: {},
      create: {
        email: adminEmail,
        name: 'Master Admin',
        password: hashedPassword,
        role: 'ADMIN'
      },
    });
    console.log("Database seeded successfully with Master Admin.");
  } catch (error) {
    console.error("Failed to seed database:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();

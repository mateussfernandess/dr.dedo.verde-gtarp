import { execSync } from 'child_process';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

async function main() {
  console.log("Starting deployment setup...");

  let pushUrl = process.env.DATABASE_URL || "";

  // prisma db push CANNOT run over PgBouncer transaction mode (port 6543)
  // It requires session mode (port 5432 on the pooler).
  // We dynamically rewrite the URL just for the push command.
  if (pushUrl.includes(':6543') || pushUrl.includes('pgbouncer=true')) {
    console.log("Rewriting connection pooler URL to session pooler for migrations...");
    pushUrl = pushUrl.replace(':6543', ':5432').replace('pgbouncer=true', '').replace('?&', '?').replace('&&', '&');
    if (pushUrl.endsWith('?')) pushUrl = pushUrl.slice(0, -1);
  }

  // 1. Run migrations / push schema
  try {
    console.log("Pushing database schema (using Session port 5432)...");
    execSync('npx prisma db push --accept-data-loss', {
      stdio: 'inherit',
      env: { ...process.env, DATABASE_URL: pushUrl }
    });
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

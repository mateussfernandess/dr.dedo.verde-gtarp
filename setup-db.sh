#!/bin/bash
echo "DATABASE_URL=\"postgresql://postgres:%5B%212HN4reHvJb_uy%2F%5D@db.ueqetikfierxdssneiht.supabase.co:5432/postgres?schema=public\"" > .env.production
echo "NEXTAUTH_SECRET=\"super-secret-key\"" >> .env.production
echo "ADMIN_EMAIL=\"admin@admin.com\"" >> .env.production
echo "ADMIN_PASSWORD=\"admin\"" >> .env.production

npx dotenv -e .env.production -- npx prisma db push
npx dotenv -e .env.production -- npm run prisma:seed

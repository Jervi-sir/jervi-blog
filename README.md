how i have built the project

1- did the types
2- installed Prisma
  npm install prisma @prisma/client
  npx prisma init
    used sqlite
      sqlite3 dev.db
        .databases
    in .env did this DATABASE_URL="file:./dev.db"
  npx prisma generate
  npx prisma db push
  npx prisma studio


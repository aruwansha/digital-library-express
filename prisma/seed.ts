import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  /* =====================
     ROLES
  ===================== */
  await prisma.roles.createMany({
    data: [
      { id: 1, name: "Admin", code: "ADMIN" },
      { id: 2, name: "User", code: "USER" },
    ],
    skipDuplicates: true,
  });

  /* =====================
     CATEGORIES
  ===================== */
  await prisma.categories.createMany({
    data: [
      { name: "Technology", code: "TECH" },
      { name: "Science", code: "SCIENCE" },
      { name: "Novel", code: "NOVEL" },
    ],
    skipDuplicates: true,
  });

  /* =====================
     GENRES
  ===================== */
  await prisma.genres.createMany({
    data: [
      { name: "Programming", code: "PROGRAMMING" },
      { name: "Physics", code: "PHYSICS" },
      { name: "Fantasy", code: "FANTASY" },
    ],
    skipDuplicates: true,
  });

  /* =====================
     AUTHORS
  ===================== */
  const author = await prisma.authors.findFirst({
    where: { name: "Robert C. Martin" },
  });

  if (!author) {
    await prisma.authors.create({
      data: { name: "Robert C. Martin" },
    });
  }

  /* =====================
     PUBLISHERS
  ===================== */
  const publisher = await prisma.publishers.findFirst({
    where: { name: "Prentice Hall" },
  });

  if (!publisher) {
    publisher;
    await prisma.authors.create({
      data: { name: "Prentice Hall" },
    });
  }

  /* =====================
     BOOK
  ===================== */
  const book = await prisma.books.create({
    data: {
      isbn: "9780132350884",
      title: "Clean Code",
      year: 2008,
      author_id: author?.id ?? null, 
      publisher_id: publisher?.id ?? null,
      category_id: 1, // TECH
    },
  });

  /* =====================
     BOOK COPIES
  ===================== */
  await prisma.book_copies.createMany({
    data: [
      {
        book_id: book.id,
        copy_code: "CC-001",
        status: "AVAILABLE",
      },
      {
        book_id: book.id,
        copy_code: "CC-002",
        status: "AVAILABLE",
      },
    ],
  });

  /* =====================
     ADMIN USER
  ===================== */
  await prisma.users.create({
    data: {
      firstname: "Super",
      lastname: "Admin",
      email: "admin@library.com",
      password: await bcrypt.hash(process.env.INITIAL_ADMIN_PASSWORD || "admin123", 10),
      role_id: 1, // ADMIN
      max_borrow_limit: 99,
    },
  });

  console.log("✅ Seeding completed");
}



main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

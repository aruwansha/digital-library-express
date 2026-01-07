import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { IBookRepository } from "../domain/ports/BookRepository";
import { Book } from "../domain/models/Book";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

export const bookDatabaseRepository = (): IBookRepository => {
  const findAll = async (query?: any): Promise<Book[]> => {
    return prisma.books.findMany();
  };

  const findById = async (id: number): Promise<Book | null> => {
    return prisma.books.findUnique({ where: { id } });
  };

  const findByIsbn = async (isbn: string): Promise<Book | null> => {
    return prisma.books.findUnique({ where: { isbn } });
  };

  const create = (
    payload: Omit<Book, "id" | "created_at" | "updated_at">
  ): Promise<Book> => {
    return prisma.books.create({
      data: payload,
    });
  };

  const update = async (
    id: number,
    bookData: Omit<Book, "id" | "created_at" | "updated_at">
  ): Promise<Book | null> => {
    return prisma.books.update({
      where: { id },
      data: bookData,
    });
  };

  const remove = async (id: number): Promise<boolean> => {
    try {
      await prisma.books.delete({ where: { id } });
      return true;
    } catch (error) {
      return false;
    }
  };

  return { findAll, findById, findByIsbn, create, update, delete: remove };
};

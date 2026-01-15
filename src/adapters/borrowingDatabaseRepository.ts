import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { IBorrowingRepository } from "../domain/ports/BorrowingRepository";
import { Borrowing } from "../domain/models/Borrowing";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

export const bookDatabaseRepository = (): IBorrowingRepository => {
  const findAllByUserId = async (userId: number): Promise<Borrowing[]> => {
    return prisma.borrowings.findMany( {where: { user_id: userId }} );
  };

  const findById = async (id: number): Promise<Borrowing | null> => {
    return prisma.borrowings.findUnique({ where: { id } });
  };

  const create = (
    payload: Omit<Borrowing, "id" | "created_at" | "updated_at">
  ): Promise<Borrowing> => {
    return prisma.borrowings.create({
      data: payload,
    });
  };

  const update = async (
    id: number,
    borrowingData: Omit<Borrowing, "id" | "created_at" | "updated_at">
  ): Promise<Borrowing | null> => {
    return prisma.borrowings.update({
      where: { id },
      data: borrowingData,
    });
  };

  const remove = async (id: number): Promise<boolean> => {
    try {
      await prisma.borrowings.delete({ where: { id } });
      return true;
    } catch (error) {
      return false;
    }
  };

  return { findAllByUserId, findById, create, update, delete: remove };
};
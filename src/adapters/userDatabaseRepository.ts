import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { IUserRepository } from "../domain/ports/UserRepository";
import { User } from "../domain/models/User";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

export const userDatabaseRepository = (): IUserRepository => {
  const findAll = async (query?: any): Promise<User[]> => {
    return prisma.users.findMany();
  };

  const findById = async (id: number): Promise<User | null> => {
    return prisma.users.findUnique({ where: { id } });
  };

  const findByEmail = async (email: string): Promise<User | null> => {
    return prisma.users.findUnique({ where: { email } });
  };

  const create = async (
    payload: Omit<User, "id" | "created_at" | "updated_at">
  ): Promise<User> => {
    return prisma.users.create({
      data: {
        email: payload.email,
        password: payload.password,
        firstname: payload.firstname,
        lastname: payload.lastname,
        max_borrow_limit: payload.max_borrow_limit!,
        role_id: payload.role_id!,
      },
    });
  };

  const update = async (
    id: number,
    payload: Partial<User>
  ): Promise<User | null> => {
    return prisma.users.update({
      where: { id },
      data: payload,
    });
  };

  const remove = async (id: number): Promise<boolean> => {
    await prisma.users.delete({ where: { id } });
    return true;
  };

  return { findAll, findById, findByEmail, create, update, delete: remove };
};

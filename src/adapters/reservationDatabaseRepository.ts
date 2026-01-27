import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { IReservationRepository } from "../domain/ports/ReservationRepository";
import { Reservation } from "../domain/models/Reservation";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

export const reservationDatabaseRepository = (): IReservationRepository => {
  const findAll = async (): Promise<Reservation[]> => {
    return prisma.reservations.findMany();
  };

  const findAllByUserId = async (userId: number): Promise<Reservation[]> => {
    return prisma.reservations.findMany({ where: { user_id: userId } });
  };

  const findById = async (id: number): Promise<Reservation | null> => {
    return prisma.reservations.findUnique({ where: { id } });
  };

  const create = (
    payload: Omit<Reservation, "id" | "created_at" | "updated_at">
  ): Promise<Reservation> => {
    return prisma.reservations.create({
      data: payload,
    });
  };

  const update = async (
    id: number,
    reservationData: Partial<Reservation>
  ): Promise<Reservation | null> => {
    return prisma.reservations.update({
      where: { id },
      data: reservationData,
    });
  };

  const remove = async (id: number): Promise<boolean> => {
    try {
      await prisma.reservations.delete({ where: { id } });
      return true;
    } catch (error) {
      return false;
    }
  };

  return { findAll, findAllByUserId, findById, create, update, delete: remove };
};

import { Reservation } from "../models/Reservation";

export interface IReservationRepository {
  findAll(): Promise<Reservation[]>;
  findAllByUserId(userId: number): Promise<Reservation[]>;
  findById(id: number): Promise<Reservation | null>;
  create(
    reservation: Omit<Reservation, "id" | "created_at" | "updated_at">
  ): Promise<Reservation>;
  update(
    id: number,
    reservation: Partial<Reservation>
  ): Promise<Reservation | null>;
  delete(id: number): Promise<Boolean>;
}

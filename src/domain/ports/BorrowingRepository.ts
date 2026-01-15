import { Borrowing } from "../models/Borrowing";

export interface IBorrowingRepository {
  findAllByUserId(userId: number): Promise<Borrowing[]>;
  findById(id: number): Promise<Borrowing | null>;
  create(borrowing: Omit<Borrowing, "id" | "created_at" | "updated_at">): Promise<Borrowing>;
  update(id: number, borrowing: Partial<Borrowing>): Promise<Borrowing | null>;
  delete(id: number): Promise<boolean>;
}
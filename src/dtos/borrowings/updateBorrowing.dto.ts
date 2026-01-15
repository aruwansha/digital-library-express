import { BorrowingStatus } from "../../domain/models/Borrowing";

export interface UpdateBorrowingDto {
  user_id: number;
  book_copy_id: number;
  borrowed_at: Date;
  due_date: Date;
  status: BorrowingStatus;
  returned_at?: Date | null;
}
export enum BorrowingStatus {
  BORROWED = "borrowed",
  RETURNED = "returned",
  OVERDUE = "overdue",
}

export interface Borrowing {
  id: number;
  user_id: number;
  book_copy_id: number;
  borrowed_at: Date;
  due_date: Date;
  returned_at?: Date | null;
  status: string;
  created_at: Date;
  updated_at: Date;
}

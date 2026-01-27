export enum ReservationStatus {
  PENDING = "pending",
  ACTIVE = "active",
  CANCELLED = "cancelled",
  FULFILLED = "fullfilled",
}

export interface Reservation {
  id: number;
  user_id: number;
  book_id: number;
  reserved_at: Date;
  status: string;
}
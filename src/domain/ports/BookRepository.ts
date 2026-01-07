import { Book } from "../models/Book";

export interface IBookRepository {
  findAll(): Promise<Book[]>;
  findById(id: number): Promise<Book | null>;
  findByIsbn(isbn: string): Promise<Book | null>;
  create(book: Omit<Book, "id" | "created_at" | "updated_at">): Promise<Book>;
  update(id: number, book: Partial<Book>): Promise<Book | null>;
  delete(id: number): Promise<boolean>;
}
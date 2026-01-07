export interface Book {
  id: number;
  isbn: string;
  title: string;
  author_id?: number | null;
  publisher_id?: number | null;
  year: number;
  // image?: Uint8Array | null;
  category_id?: number | null;
  created_at: Date;
  updated_at: Date;
}
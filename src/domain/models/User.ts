export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  max_borrow_limit?: number;
  role_id?: number;
  created_at: Date;
  updated_at: Date;
}

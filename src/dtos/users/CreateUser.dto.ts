export interface CreateUserDto {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  max_borrow_limit?: number;
  role_id?: number;
}

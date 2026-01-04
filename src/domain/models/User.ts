export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  maxBorrowLimit?: number;
  roleId?: number;
  createdAt: Date;
  updatedAt: Date;
}

import { User } from '../models/User'

export interface IUserRepository {
  findAll(query?: any): Promise<User[]>
  findById(id: number): Promise<User | null>
  findByEmail(email: string): Promise<User | null>
  create(payload: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User>
  update(id: number, payload: Partial<User>): Promise<User | null>
  delete(id: number): Promise<boolean>
}
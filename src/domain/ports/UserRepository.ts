import { User } from '../models/User'

export interface IUserRepository {
  findAll(query?: any): Promise<User[]>
  findById(id: string): Promise<User | null>
  findByEmail(email: string): Promise<User | null>
  create(payload: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User>
  update(id: string, payload: Partial<User>): Promise<User | null>
  delete(id: string): Promise<boolean>
}
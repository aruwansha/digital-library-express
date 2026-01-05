import { IUserRepository } from "../domain/ports/UserRepository";
import { User } from "../domain/models/User";

export const userInMemoryRepository = (
  initial: User[] = []
): IUserRepository => {
  const store = new Map<string, User>();
  let _id = 1;

  // seed initial data if provided
  initial.forEach((user) => {
    store.set(String(_id), { ...user, id: String(_id) });
    _id++;
  });

  const findAll = async (query?: any): Promise<User[]> => {
    return Array.from(store.values());
  };

  const findById = async (id: string): Promise<User | null> => {
    return store.get(id) || null;
  };

  const findByEmail = async (email: string): Promise<User | null> => {
     return Array.from(store.values()).find(user => user.email === email) || null;
  };

  const create = async (
    payload: Omit<User, "id" | "createdAt">
  ): Promise<User> => {
    const id = String(_id++);
    const user: User = {
      id,
      ...payload,
      createdAt: new Date(),
    };
    store.set(id, user);
    return user;
  };

  const update = async (
    id: string,
    payload: Partial<User>
  ): Promise<User | null> => {
    const existing = store.get(id);
    if (!existing) return null;
    const updated: User = { ...existing, ...payload, id };
    store.set(id, updated);
    return updated;
  };

  const remove = async (id: string): Promise<boolean> => {
    return store.delete(id);
  };

  return { findAll, findById, findByEmail, create, update, delete: remove };
};

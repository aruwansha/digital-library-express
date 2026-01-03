import { Request, Response } from "express";
import { IUserRepository } from "../domain/ports/UserRepository";
import { User } from "../domain/models/User";
import { CreateUserRequest } from "../types/requests/users/CreateUserRequest";

export const usersController = (repo: IUserRepository) => {
  const getUsers = async (req: Request, res: Response): Promise<void> => {
    try {
      const users = await repo.findAll(req.query);
      res.status(200).json(users);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const getUserById = async (
    req: Request<{ id: string }>,
    res: Response<User | { message: string }>
  ): Promise<void> => {
    try {
      const user = await repo.findById(req.params.id);
      if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
      }
      res.status(200).json(user);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const createUser = async (
    req: CreateUserRequest,
    res: Response
  ): Promise<void> => {
    try {
      const user = await repo.create(req.body);
      // Handle loginAfterAdd business logic if needed
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ message: "Failed to create user" });
    }
  };

  const updateUser = async (
    req: Request<{ id: string }>,
    res: Response<User | { message: string }>
  ): Promise<void> => {
    try {
      const updated = await repo.update(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ message: "User not found" });
        return;
      }
      res.status(200).json(updated);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const deleteUser = async (
    req: Request<{ id: string }>,
    res: Response<{ message: string }>
  ): Promise<void> => {
    try {
      const ok = await repo.delete(req.params.id);
      if (!ok) {
        res.status(404).json({ message: "User not found" });
        return;
      }
      res.status(204).json({message: "Success"});
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  return { getUsers, getUserById, createUser, updateUser, deleteUser };
};

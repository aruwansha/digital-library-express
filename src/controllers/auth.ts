import { Request, Response } from "express";
import { IUserRepository } from "../domain/ports/UserRepository";
import { LoginDto } from "../dtos/auth/Login.dto";
import { RegisterDto } from "../dtos/auth/Register.dto";
import {
  loginValidation,
  registerValidation,
} from "../validators/AuthValidator";

export const authController = (repo: IUserRepository) => {
  const login = async (
    req: Request<{}, {}, LoginDto>,
    res: Response
  ): Promise<void> => {
    try {
      const { error } = loginValidation(req.body);
      if (error) {
        res.status(400).json({ message: error.details[0].message });
        return;
      }

      const user = await repo.findByEmail(req.body.email);
      if (!user) {
        res.status(400).json({ message: "email atau password salah" });
        return;
      }

      const isPasswordMatch = user?.password === req.body.password;
      if (!isPasswordMatch) {
        res.status(404).json({ message: "email atau password salah" });
        return;
      }

      res.status(200).json({ message: "behasil login" });
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const register = async (
    req: Request<{}, {}, RegisterDto>,
    res: Response
  ): Promise<void> => {
    try {
      const { error } = registerValidation(req.body);
      if (error) {
        res.status(400).json({ message: error.details[0].message });
        return;
      }

      await repo.create(req.body);
      res.status(200).json({ message: "behasil register" });
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  return { login, register };
};

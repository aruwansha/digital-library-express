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
      const payload: LoginDto = {
        ...req.body,
        email: req.body.email.toLowerCase(),
      };

      const { error } = loginValidation(payload);
      if (error) {
        res.status(400).json({ message: error.details[0].message });
        return;
      }

      const user = await repo.findByEmail(payload.email);
      if (!user) {
        res
          .status(400)
          .json({ message: "email atau password salahh", payload });
        return;
      }

      const isPasswordMatch = user?.password === payload.password;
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
      const payload: RegisterDto = {
        ...req.body,
        email: req.body.email.toLowerCase(),
      };

      const { error } = registerValidation(payload);
      if (error) {
        res.status(400).json({ message: error.details[0].message });
        return;
      }

      const isEmailTaken = await repo.findByEmail(payload.email);
      if (isEmailTaken) {
        res.status(400).json({ message: "Email already taken" });
        return;
      }

      payload.role_id = 2
      payload.max_borrow_limit = 1

      const newUser = await repo.create(payload);
      res.status(200).json({ message: "behasil register", data: newUser });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  return { login, register };
};

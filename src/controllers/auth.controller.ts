import { Request, Response } from "express";
import { IUserRepository } from "../domain/ports/UserRepository";
import { LoginDto } from "../dtos/auth/Login.dto";
import { RegisterDto } from "../dtos/auth/Register.dto";
import {
  loginValidation,
  registerValidation,
} from "../validators/AuthValidator";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const authController = (repo: IUserRepository) => {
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
        res.status(400).json({ message: "Email sudah digunakan" });
        return;
      }

      const hashedPassword = await bcrypt.hash(payload.password, 10);
      payload.role_id = 2;
      payload.max_borrow_limit = 1;
      payload.password = hashedPassword;

      await repo.create(payload);

      res.status(201).json({
        data: {
          status: true,
          message: "Berhasil Registrasi",
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  };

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
        res.status(400).json({ message: "email atau password salah" });
        return;
      }

      const isPasswordMatch = await bcrypt.compare(
        payload.password,
        user.password
      );

      if (!isPasswordMatch) {
        res.status(404).json({ message: "email atau password salah" });
        return;
      }

      const token = generateToken(user.id, user.role_id!);
      res.status(200).json({
        data: {
          token,
          status: true,
          message: "Berhasil Login",
        },
      });
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  };

  const generateToken = (userId: number, roleId: number): string => {
    return jwt.sign({ userId, roleId }, process.env.JWT_SECRET!, {
      expiresIn: "3d",
    });
  };

  return { login, register };
};

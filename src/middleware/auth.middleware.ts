import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

// Extend Express Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: number;
        roleId: number;
      };
    }
  }
}

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
        userId: number;
        roleId: number;
      };

      req.user = decoded;
      next();
    } catch (error) {
      res.status(401).json({ message: "Token tidak valid" });
    }
  } else {
    res.status(401).json({ message: "Token tidak ditemukan" });
  }
};

export const authorize = (...roles: number[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.roleId)) {
      return res.status(403).json({
        message: "Tidak diizinkan untuk mengakses endpoint ini",
      });
    }
    next();
  };
};

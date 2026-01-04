import { Router } from "express";
import { userInMemoryRepository } from "../adapters/userInMemoryRepository";
import { authController } from "../controllers/auth";

const router = Router();
const repo = userInMemoryRepository();
const controller = authController(repo);

router.post("/login", controller.login);
router.post("/register", controller.register);

export default router;

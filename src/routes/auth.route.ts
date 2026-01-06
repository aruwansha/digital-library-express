import { Router } from "express";
import { userInMemoryRepository } from "../adapters/userInMemoryRepository";
import { userDatabaseRepository } from "../adapters/userDatabaseRepository";
import { authController } from "../controllers/auth.controller";

const router = Router();
const repo = userDatabaseRepository();
const controller = authController(repo);

router.post("/login", controller.login);
router.post("/register", controller.register);

export default router;

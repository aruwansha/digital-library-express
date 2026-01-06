import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { userInMemoryRepository } from "../adapters/userInMemoryRepository";
import { userDatabaseRepository } from "../adapters/userDatabaseRepository";
import { protect, authorize } from "../middleware/auth.middleware";

const router = Router();
const repo = userDatabaseRepository();
const controller = userController(repo);

router.use(protect, authorize(1));

router.get("/", controller.getUsers);
router.get("/:id", controller.getUserById);
router.post("/", controller.createUser);
router.put("/:id", controller.updateUser);
router.delete("/:id", controller.deleteUser);

export default router;

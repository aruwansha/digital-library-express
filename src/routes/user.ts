import { Router } from "express";
import { userController } from "../controllers/user";
import { userInMemoryRepository } from "../adapters/userInMemoryRepository";
import { userDatabaseRepository } from "../adapters/userDatabaseRepository";

const router = Router();
const repo = userDatabaseRepository();
const controller = userController(repo);

router.get("/", controller.getUsers);
router.get("/:id", controller.getUserById);
router.post("/", controller.createUser);
router.put("/:id", controller.updateUser);
router.delete('/:id', controller.deleteUser)


export default router;

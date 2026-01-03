import { Router } from "express";
import { usersController } from "../controllers/users";
import { createInMemoryRepository } from "../adapters/createInMemoryRepository";

const router = Router();
const repo = createInMemoryRepository();
const controller = usersController(repo);

router.get("/", controller.getUsers);
router.get("/:id", controller.getUserById);
router.post("/", controller.createUser);
router.put("/:id", controller.updateUser);
router.delete('/:id', controller.deleteUser)


export default router;

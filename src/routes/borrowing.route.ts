import { Router } from "express";
import { borrowingController } from "../controllers/borrowing.controller";
import { bookDatabaseRepository } from "../adapters/borrowingDatabaseRepository";
import { protect, authorize } from "../middleware/auth.middleware";

const router = Router();
const controller = borrowingController(bookDatabaseRepository());

router.get("/user/:userId", protect, controller.getBorrowingsByUserId);
router.get("/:id", protect, controller.getBorrowingById);
router.post("/", protect, authorize(1), controller.createBorrowing);
router.put("/:id", protect, authorize(1), controller.updateBorrowing);
router.delete("/:id", protect, authorize(1),controller.deleteBorrowing);

export default router;

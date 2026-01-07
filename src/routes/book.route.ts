import { Router } from "express";
import { bookController } from "../controllers/book.controller";
import { bookDatabaseRepository } from "../adapters/bookDatabaseRepository";
import { protect, authorize } from "../middleware/auth.middleware";

const router = Router();
const repo = bookDatabaseRepository();
const controller = bookController(repo);

// Public Routes
router.get("/", controller.getBooks);
router.get("/:id", controller.getBookById);

// Protected Routes (Admin only - Role ID 1)
router.post("/", protect, authorize(1), controller.createBook);
router.put("/:id", protect, authorize(1), controller.updateBook);
router.delete("/:id", protect, authorize(1), controller.deleteBook);

export default router;

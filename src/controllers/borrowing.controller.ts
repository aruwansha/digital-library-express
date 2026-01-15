import { Request, Response } from "express";
import { IBorrowingRepository } from "../domain/ports/BorrowingRepository";
import { CreateBorrowingDto } from "../dtos/borrowings/createBorrowing.dto";
import { UpdateBorrowingDto } from "../dtos/borrowings/updateBorrowing.dto";
import { sendError, sendSuccess } from "../utils/httpResponse";

export const borrowingController = (repository: IBorrowingRepository) => {
  const getBorrowingsByUserId = async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        sendError(res, "Invalid user ID", null, 400);
      }
      const borrowings = await repository.findAllByUserId(userId);
      sendSuccess(res, borrowings, "Success", 200);
    } catch (error) {
      sendSuccess(res, error, "Error fetching borrowings", 500);
    }
  };

  const getBorrowingById = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        sendError(res, "Invalid ID", null, 400);
      }
      const borrowing = await repository.findById(id);
      if (!borrowing) {
        sendError(res, "Borrowing record not found", null, 404);
      }
      return res.json(borrowing);
    } catch (error) {
      sendError(res, "Error fetching borrowing record", error, 500);
    }
  };

  const createBorrowing = async (
    req: Request<{}, {}, CreateBorrowingDto>,
    res: Response
  ) => {
    try {
      const data = {
        ...req.body,
        borrowed_at: new Date(),
        due_date: new Date(),
        status: "borrowed",
      };
      const borrowing = await repository.create(data);
      if (!borrowing) {
        sendError(res, "Error creating borrowing record", null, 500);
      }
      sendSuccess(res, borrowing, "Success", 201);
    } catch (error) {
      sendError(res, "Error creating borrowing record", error, 500);
    }
  };

  const updateBorrowing = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        sendError(res, "Invalid ID", null, 400);
      }
      const updated = await repository.update(id, req.body);
      if (!updated) {
        sendError(res, "Borrowing record not found", null, 404);
      }
      sendSuccess(res, updated, "Success", 200);
    } catch (error) {
      sendError(res, "Error updating borrowing record", error, 500);
    }
  };

  const deleteBorrowing = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        sendError(res, "Invalid ID", null, 400);
      }
      const success = await repository.delete(id);
      if (!success)
        sendError(
          res,
          "Borrowing record not found or could not be deleted",
          null,
          404
        );
      sendSuccess(res, null, "Success", 200);
    } catch (error) {
      sendError(res, "Error deleting borrowing record", error, 500);
    }
  };

  return {
    getBorrowingsByUserId,
    getBorrowingById,
    createBorrowing,
    updateBorrowing,
    deleteBorrowing,
  };
};

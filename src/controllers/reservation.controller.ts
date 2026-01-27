import { Request, Response } from "express";
import { IReservationRepository } from "../domain/ports/ReservationRepository";
import { sendError, sendSuccess } from "../utils/httpResponse";

export const reservationController = (repository: IReservationRepository) => {
  const getReservations = async (req: Request, res: Response) => {
    try {
      const reservations = await repository.findAll();
      sendSuccess(res, reservations, "Reservations retrieved successfully");
    } catch (error) {
      sendError(res, "Failed to retrieve reservations", error);
    }
  };

  const getReservationsByUserId = async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        sendError(res, "Invalid user ID", null, 400);
      }
      const reservations = await repository.findAllByUserId(userId);
      if (req.user!.userId !== userId && req.user!.roleId !== 1) {
        sendError(res, "You can only access your own reservations", null, 403);
      }
      sendSuccess(res, reservations, "Success", 200);
    } catch (error) {
      sendSuccess(res, error, "Error fetching reservations", 500);
    }
  };

  const getReservationById = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        sendError(res, "Invalid ID", null, 400);
      }
      const reservation = await repository.findById(id);
      if (!reservation) {
        sendError(res, "Reservation record not found", null, 404);
      }
      if (req.user!.userId !== reservation!.user_id && req.user!.roleId !== 1) {
        sendError(res, "You can only access your own reservations", null, 403);
      }
      sendSuccess(res, reservation, "Success", 200);
    } catch (error) {
      sendError(res, "Error fetching reservation record", error, 500);
    }
  };

  const createReservation = async (req: Request, res: Response) => {
    try {
      const reservation = await repository.create(req.body);
      if (!reservation) {
        sendError(res, "Error creating borrowing record", null, 500);
      }
      sendSuccess(res, reservation, "Success", 201);
    } catch (error) {
      sendError(res, "Error creating reservation record", error, 500);
    }
  };

  const updateReservation = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        sendError(res, "Invalid ID", null, 400);
      }
      const reservation = await repository.findById(id);
      if (!reservation) {
        sendError(res, "Reservation record not found", null, 404);
      }

      if (req.user!.userId !== reservation!.user_id && req.user!.roleId !== 1) {
        sendError(res, "You can only update your own reservations", null, 403);
      }

      const updated = await repository.update(id, req.body);
      sendSuccess(res, updated, "Success", 200);
    } catch (error) {
      sendError(res, "Error updating reservation record", error, 500);
    }
  };

  const deleteReservation = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        sendError(res, "Invalid ID", null, 400);
      }

      const reservation = await repository.findById(id);
      if (!reservation) {
        sendError(res, "Reservation record not found", null, 404);
      }

      if (req.user!.userId !== reservation!.user_id && req.user!.roleId !== 1) {
        sendError(res, "You can only delete your own reservations", null, 403);
      }
      const success = await repository.delete(id);
      if (!success)
        sendError(
          res,
          "Reservation record not found or could not be deleted",
          null,
          404,
        );
      sendSuccess(res, null, "Success", 200);
    } catch (error) {
      sendError(res, "Error deleting reservation record", error, 500);
    }
  };

  return {
    getReservations,
    getReservationsByUserId,
    getReservationById,
    createReservation,
    updateReservation,
    deleteReservation,
  };
};

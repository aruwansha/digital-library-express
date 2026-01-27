import { Router } from "express";
import { reservationController } from "../controllers/reservation.controller";
import { reservationDatabaseRepository } from "../adapters/reservationDatabaseRepository";
import { authorize, protect } from "../middleware/auth.middleware";

const router = Router();
const controller = reservationController(reservationDatabaseRepository());

router.get("/", protect, authorize(1), controller.getReservations);
router.get("/user/:userId", protect, controller.getReservationsByUserId);
router.get("/:id", protect, controller.getReservationById);
router.post("/", protect, controller.createReservation);
router.put("/:id", protect, controller.updateReservation);
router.delete("/:id", protect, controller.deleteReservation);

export default router;

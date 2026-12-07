import { Router } from "express";
import {
  createReservation,
  lookupReservation,
} from "../controllers/reservation-controller.js";

const router = Router();

router.post("/", createReservation);
router.get("/:codigo", lookupReservation);

export default router;

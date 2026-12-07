import { Router } from "express";
import {
  receiveWhatsAppMessage,
  verifyWhatsAppWebhook,
} from "../controllers/webhook-controller.js";

const router = Router();

router.get("/", verifyWhatsAppWebhook);
router.post("/", receiveWhatsAppMessage);

export default router;

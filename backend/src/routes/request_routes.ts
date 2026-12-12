import { Router } from "express";
import RequestController from "../controllers/request_controller.js";
import tokenMiddleware from "../middlewares/auth/token_middleware.js";
import checkDonorRequestsQueryMiddleware from "../middlewares/requests/check_donor_requests_query_middleware.js";
import checkRequestIdMiddleware from "../middlewares/requests/check_request_id_middleware.js";

const router = Router();

// Donor: list open requests (with optional filters)
router.get(
  "/donor",
  tokenMiddleware,
  checkDonorRequestsQueryMiddleware,
  RequestController.getDonorRequests,
);

// Donor: "I can help"
router.post(
  "/:request_id/respond",
  tokenMiddleware,
  checkRequestIdMiddleware,
  RequestController.respondToRequest,
);

export default router;

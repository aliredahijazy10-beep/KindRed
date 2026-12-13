import { Router } from "express";
import ResponseController from "../controllers/response_controller.js";
import tokenMiddleware from "../middlewares/auth/token_middleware.js";
import checkResponseIdMiddleware from "../middlewares/responses/check_response_id_middleware.js";
import checkResponseStatusMiddleware from "../middlewares/responses/check_response_status_middleware.js";

const router = Router();

// Admin: accept / reject a donor, or mark the donation as done
router.put(
  "/:response_id",
  tokenMiddleware,
  checkResponseIdMiddleware,
  checkResponseStatusMiddleware,
  ResponseController.updateResponseStatus,
);

export default router;

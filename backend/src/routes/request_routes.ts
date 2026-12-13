import { Router } from "express";
import RequestController from "../controllers/request_controller.js";
import tokenMiddleware from "../middlewares/auth/token_middleware.js";
import checkDonorRequestsQueryMiddleware from "../middlewares/requests/check_donor_requests_query_middleware.js";
import checkRequestIdMiddleware from "../middlewares/requests/check_request_id_middleware.js";
import checkAdminRequestsQueryMiddleware from "../middlewares/requests/check_admin_requests_query_middleware.js";
import checkCreateRequestMiddleware from "../middlewares/requests/check_create_request_middleware.js";
import checkCloseRequestMiddleware from "../middlewares/requests/check_close_request_middleware.js";

const router = Router();

// ---------- Donor ----------

// list open requests (with optional filters)
router.get(
  "/donor",
  tokenMiddleware,
  checkDonorRequestsQueryMiddleware,
  RequestController.getDonorRequests,
);

// "I can help"
router.post(
  "/:request_id/respond",
  tokenMiddleware,
  checkRequestIdMiddleware,
  RequestController.respondToRequest,
);

// ---------- Admin ----------

// list my requests (?status=open is optional)
router.get(
  "/admin",
  tokenMiddleware,
  checkAdminRequestsQueryMiddleware,
  RequestController.getAdminRequests,
);

// create a request
router.post(
  "/",
  tokenMiddleware,
  checkCreateRequestMiddleware,
  RequestController.createRequest,
);

// the donors who responded to one request
router.get(
  "/:request_id/responses",
  tokenMiddleware,
  checkRequestIdMiddleware,
  RequestController.getRequestResponses,
);

// mark as fulfilled or cancelled
router.put(
  "/:request_id/status",
  tokenMiddleware,
  checkRequestIdMiddleware,
  checkCloseRequestMiddleware,
  RequestController.closeRequest,
);

export default router;

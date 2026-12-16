import { Router } from "express";
import DonorController from "../controllers/donor_controller.js";
import tokenMiddleware from "../middlewares/auth/token_middleware.js";
import checkUpdateHealthMiddleware from "../middlewares/donors/check_update_health_middleware.js";
import checkUpdateProfileMiddleware from "../middlewares/donors/check_update_profile_middleware.js";
import checkChangePasswordMiddleware from "../middlewares/donors/check_change_password_middleware.js";

const router = Router();

// "me" = the signed-in donor (their id comes from the cookie, not the URL)
router.get("/me", tokenMiddleware, DonorController.getMyDonor);

router.put(
  "/me/health",
  tokenMiddleware,
  checkUpdateHealthMiddleware,
  DonorController.updateHealth,
);

router.put(
  "/me/profile",
  tokenMiddleware,
  checkUpdateProfileMiddleware,
  DonorController.updateProfile,
);

router.put(
  "/me/password",
  tokenMiddleware,
  checkChangePasswordMiddleware,
  DonorController.changePassword,
);

export default router;

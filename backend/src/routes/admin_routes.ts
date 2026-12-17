import { Router } from "express";
import AdminController from "../controllers/admin_controller.js";
import tokenMiddleware from "../middlewares/auth/token_middleware.js";
import checkCreateAdminMiddleware from "../middlewares/admins/check_create_admin_middleware.js";
import checkUpdateAdminProfileMiddleware from "../middlewares/admins/check_update_admin_profile_middleware.js";
import checkChangeAdminPasswordMiddleware from "../middlewares/admins/check_change_admin_password_middleware.js";

const router = Router();

// Admin profile ("me" = the signed-in admin)
router.get("/me", tokenMiddleware, AdminController.getMyAdmin);

router.put(
  "/me/profile",
  tokenMiddleware,
  checkUpdateAdminProfileMiddleware,
  AdminController.updateProfile,
);

router.put(
  "/me/password",
  tokenMiddleware,
  checkChangeAdminPasswordMiddleware,
  AdminController.changePassword,
);

// Team (the admins of my organization)
router.get("/team", tokenMiddleware, AdminController.getTeam);

router.post(
  "/team",
  tokenMiddleware,
  checkCreateAdminMiddleware,
  AdminController.createAdmin,
);

export default router;

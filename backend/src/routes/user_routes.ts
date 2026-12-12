import { Router } from "express";
import UserController from "../controllers/user_controller.js";
import donorSignUpMiddleware from "../middlewares/auth/donor_signup_middleware.js";
import loginMiddleware from "../middlewares/auth/login_middleware.js";
import tokenMiddleware from "../middlewares/auth/token_middleware.js";
import setPasswordMiddleware from "../middlewares/auth/set_password_middleware.js";

const router = Router();

router.post("/donor_signup", donorSignUpMiddleware, UserController.donorSignUp);
router.post("/donor_login", loginMiddleware, UserController.donorLogin);
router.post("/admin_login", loginMiddleware, UserController.adminLogin);
router.post("/logout", UserController.logout);

router.put(
  "/admin_set_password",
  tokenMiddleware, // adds req.body.id from the cookie
  setPasswordMiddleware, // runs setPasswordValidator
  UserController.adminSetPassword,
);

export default router;

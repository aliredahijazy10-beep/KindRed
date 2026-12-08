import { Router } from "express";
import UserController from "../controllers/user_controller.js";
import donorSignUpMiddleware from "../middlewares/auth/donor_signup_middleware.js";
import loginMiddleware from "../middlewares/auth/login_middleware.js";

const router = Router();

router.post("/donor_signup", donorSignUpMiddleware, UserController.donorSignUp);
router.post("/donor_login", loginMiddleware, UserController.donorLogin);

export default router;

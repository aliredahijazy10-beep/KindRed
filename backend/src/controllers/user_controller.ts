import { type CookieOptions, type Request, type Response } from "express";
import UserService from "../services/user_service.js";
import type { donorSignUpDto } from "../validations/requests/auth/validate_donor_signup.js";
import type { loginDto } from "../validations/requests/auth/validate_login.js";
import type { setPasswordDto } from "../validations/requests/auth/validate_set_password.js";
import type {
  AdminLoginResponseDtoType,
  LoginResponseDtoType,
} from "../types/responses/user_responses.js";

// Shared by every login route
const TOKEN_COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true, // JavaScript in the browser can't read it
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production", // https only in production
  maxAge: 24 * 60 * 60 * 1000, // 1 day, same as the token
};

class UserController {
  public static donorSignUp = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { fullName, email, phone, city, password }: donorSignUpDto = req.body;
    const result = await UserService.donorSignUp(
      fullName,
      email,
      phone,
      city,
      password,
    );

    if (result == 403) {
      res.status(result).json({
        message: "Email or phone number already used",
      });
      return;
    }

    if (result == 500) {
      res.status(result).json({
        message: "Internal Server Error",
      });
      return;
    }

    res.status(result).json({
      message: "Account created",
    });
  };

  public static donorLogin = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { email, password }: loginDto = req.body;
    const result: LoginResponseDtoType | 401 = await UserService.donorLogin(
      email,
      password,
    );

    if (result == 401) {
      res.status(result).json({
        message: "Wrong email or password",
      });
      return;
    }

    res.cookie("token", result.token, TOKEN_COOKIE_OPTIONS).status(200).json({
      message: "Logged in",
      full_name: result.full_name,
    });
  };

  public static adminLogin = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { email, password }: loginDto = req.body;
    const result: AdminLoginResponseDtoType | 401 =
      await UserService.adminLogin(email, password);

    if (result == 401) {
      res.status(result).json({
        message: "Wrong email or password",
      });
      return;
    }

    res.cookie("token", result.token, TOKEN_COOKIE_OPTIONS).status(200).json({
      message: "Logged in",
      full_name: result.full_name,
      must_change_password: result.must_change_password, // ← tells the frontend to show step 2
    });
  };

  // POST /auth/logout: removes the token cookie (same options it was set with)
  public static logout = async (_req: Request, res: Response): Promise<void> => {
    const { maxAge: _maxAge, ...clearOptions } = TOKEN_COOKIE_OPTIONS;
    res.clearCookie("token", clearOptions).status(200).json({
      message: "Logged out",
    });
  };

  public static adminSetPassword = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, new_password }: setPasswordDto = req.body; // id comes from tokenMiddleware
    const result = await UserService.adminSetPassword(id, new_password);

    if (result == 404) {
      res.status(result).json({
        message: "Admin not found",
      });
      return;
    }

    if (result == 400) {
      res.status(result).json({
        message: "Choose a password different from your temporary one",
      });
      return;
    }

    if (result == 500) {
      res.status(result).json({
        message: "Couldn't update password",
      });
      return;
    }

    res.status(result).json({
      message: "Password updated",
    });
  };
}

export default UserController;

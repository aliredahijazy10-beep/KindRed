import { type Request, type Response } from "express";
import UserService from "../services/user_service.js";
import type { donorSignUpDto } from "../validations/requests/auth/validate_donor_signup.js";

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
}

export default UserController;

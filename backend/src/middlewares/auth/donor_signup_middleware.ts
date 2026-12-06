import type { NextFunction, Request, Response } from "express";
import donorSignUpValidator, {
  type donorSignUpDto,
} from "../../validations/requests/auth/validate_donor_signup.js";

const donorSignUpMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data: donorSignUpDto = req.body;
  const result = donorSignUpValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  req.body = result.data; // use the cleaned data (phone is now a string)
  next();
};

export default donorSignUpMiddleware;

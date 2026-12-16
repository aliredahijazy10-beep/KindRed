import type { NextFunction, Request, Response } from "express";
import changePasswordValidator from "../../validations/requests/donors/validate_change_password.js";

const checkChangePasswordMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.body;
  const result = changePasswordValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default checkChangePasswordMiddleware;

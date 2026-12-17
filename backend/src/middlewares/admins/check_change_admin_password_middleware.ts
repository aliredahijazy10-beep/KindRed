import type { NextFunction, Request, Response } from "express";
import changeAdminPasswordValidator from "../../validations/requests/admins/validate_change_admin_password.js";

const checkChangeAdminPasswordMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.body;
  const result = changeAdminPasswordValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  req.body = result.data; // keep the converted values (phone number → text)
  next();
};

export default checkChangeAdminPasswordMiddleware;

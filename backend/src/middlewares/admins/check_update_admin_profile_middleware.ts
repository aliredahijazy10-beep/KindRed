import type { NextFunction, Request, Response } from "express";
import updateAdminProfileValidator from "../../validations/requests/admins/validate_update_admin_profile.js";

const checkUpdateAdminProfileMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.body;
  const result = updateAdminProfileValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  req.body = result.data; // keep the converted values (phone number → text)
  next();
};

export default checkUpdateAdminProfileMiddleware;

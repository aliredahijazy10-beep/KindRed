import type { NextFunction, Request, Response } from "express";
import updateProfileValidator from "../../validations/requests/donors/validate_update_profile.js";

const checkUpdateProfileMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.body;
  const result = updateProfileValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  // keep the converted values (phone number → text) for the controller
  req.body = result.data;
  next();
};

export default checkUpdateProfileMiddleware;

import type { NextFunction, Request, Response } from "express";
import updateHealthValidator from "../../validations/requests/donors/validate_update_health.js";

const checkUpdateHealthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.body;
  const result = updateHealthValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  // keep the converted values (date text → Date, "70" → 70) for the controller
  req.body = result.data;
  next();
};

export default checkUpdateHealthMiddleware;

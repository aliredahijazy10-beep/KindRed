import type { NextFunction, Request, Response } from "express";
import closeRequestValidator from "../../validations/requests/requests/validate_close_request.js";

const checkCloseRequestMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.body;
  const result = closeRequestValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default checkCloseRequestMiddleware;

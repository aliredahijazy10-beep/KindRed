import type { NextFunction, Request, Response } from "express";
import requestParamsValidator from "../../validations/requests/requests/validate_request_id.js";

const checkRequestIdMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.params;
  const result = requestParamsValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default checkRequestIdMiddleware;
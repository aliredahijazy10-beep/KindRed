import type { NextFunction, Request, Response } from "express";
import responseStatusValidator from "../../validations/requests/responses/validate_response_status.js";

const checkResponseStatusMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.body;
  const result = responseStatusValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default checkResponseStatusMiddleware;

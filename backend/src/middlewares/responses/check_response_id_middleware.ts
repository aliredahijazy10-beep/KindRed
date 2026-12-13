import type { NextFunction, Request, Response } from "express";
import responseParamsValidator from "../../validations/requests/responses/validate_response_id.js";

const checkResponseIdMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.params;
  const result = responseParamsValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default checkResponseIdMiddleware;

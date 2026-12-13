import type { NextFunction, Request, Response } from "express";
import createRequestValidator from "../../validations/requests/requests/validate_create_request.js";

const checkCreateRequestMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.body;
  const result = createRequestValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  // keep the converted values ("2" → 2, date text → Date) for the controller
  req.body = result.data;
  next();
};

export default checkCreateRequestMiddleware;

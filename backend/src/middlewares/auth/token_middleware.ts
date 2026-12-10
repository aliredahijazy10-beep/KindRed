import type { NextFunction, Request, Response } from "express";
import JwtUtils from "../../utils/token_utils.js";
import type { JwtPayload } from "jsonwebtoken";

const tokenMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const token = req.cookies?.token;
  if (!token) {
    res.status(401).json({
      message: "Unauthorized",
    });
    return;
  }

  // jwt.verify THROWS when the token is fake or expired, so catch it
  try {
    const decoded: JwtPayload = JwtUtils.verifyToken(token) as JwtPayload;
    req.body = { ...req.body, id: decoded.id as number };
    next();
  } catch {
    res.status(401).json({
      message: "Unauthorized",
    });
  }
};

export default tokenMiddleware;

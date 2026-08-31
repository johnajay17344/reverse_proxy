import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt.js";
import jwt from "jsonwebtoken"

export interface AuthRequest extends Request {
  user?: string | jwt.JwtPayload;
}

export const authGuard = (req: AuthRequest, res: Response, next: NextFunction) => {
  const { authorization } = req.headers;
  if (!authorization || !authorization.startsWith("Bearer")) {
    return res.status(401).json({ message: "authorization token not found" });
  }
  const token = authorization.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Malformed authorization header" });
  }
  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "invalid or expired Token" });
  }
};

import { Request, Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({ error: "Missing or invalid token" });
    }

    const token = header.split(" ")[1];
    const decoded = await auth.verifyIdToken(token);

    res.locals.uid = decoded.uid;
    res.locals.role = decoded.role || "user";

    next();
  } catch (error) {
    res.status(HTTP_STATUS.UNAUTHORIZED).json({ error: "Unauthorized or invalid token" });
  }
};

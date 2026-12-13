import jwt, { type JwtPayload } from "jsonwebtoken";
import Status from "@/constants/status";
import type { Request, Response, NextFunction } from "express";
import env from "@/config/env";
import UserRepository from "@/repository/user.repository";
import UserService from "@/service/user.service";
import { AppError } from "@/utils/app-error";

interface CustomJwt extends JwtPayload {
    userId: string;
    email: string;
}

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export default async function authenticateUser(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    const token =
        req.cookies?.token ||
        (authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : undefined);

    if (!token) {
        return res.status(Status.unauthorized).json({ success: false, message: "Unauthorized: No token provided" });
    }

    try {
        const decoded = jwt.verify(token, env.JWT_SECRET) as CustomJwt;
        const user = await userService.getByIdForAdmin(decoded.userId);
        if (user.isBlocked) {
            return res.status(Status.forbidden).json({ success: false, message: "Your account has been blocked" });
        }
        req.userId = user.id;
        req.userRole = user.role;
        next();
    } catch (err) {
        if (err instanceof jwt.JsonWebTokenError || err instanceof jwt.TokenExpiredError) {
            return res.status(Status.unauthorized).json({ success: false, error: err.message });
        }
        if (err instanceof AppError) {
            return res.status(err.statusCode).json({ success: false, message: err.message });
        }
        next(err);
    }
}

export function adminAuthorized(req: Request, res: Response, next: NextFunction) {
    if (!req.userRole || req.userRole !== "admin") {
        return res.status(Status.forbidden).json({ success: false, message: "you don't have the permission to perform this action." });
    }

    next();
}

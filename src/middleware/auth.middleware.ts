import jwt, { type JwtPayload } from "jsonwebtoken";
import Status from "@/constants/status";
import type { Request, Response, NextFunction } from "express";
import env from "@/config/env";
import UserRepository from "@/repository/user.repository";
import UserService from "@/service/user.service";

interface CustomJwt extends JwtPayload {
    userId: string;
    email: string;
}

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export default async function authenticateUser(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    console.log("This is token", token);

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
        console.error(err);
        if (err instanceof jwt.JsonWebTokenError || err instanceof jwt.TokenExpiredError) {
            return res.status(Status.unauthorized).json({ success: false, error: err.message });
        }
        return res.status(Status.notFound).json({ success: false, message: "user not found" });
    }
}

export async function adminAuthorized(req: Request, res: Response, next: NextFunction) {
    if (!req.userRole || req.userRole !== "admin") {
        return res.status(Status.forbidden).json({ success: false, message: "you don't have the permission to perform this action." });
    }

    next();
}

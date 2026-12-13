import type { UserRole } from "@/repository/user.repository";
import type { Request } from "express";

declare global {
    namespace Express {
        interface Request {
            userId: string;
            adminId: string;
            userRole: UserRole;
        }
    }
}

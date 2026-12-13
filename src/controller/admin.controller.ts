import Status from "@/constants/status";
import type AdminService from "@/service/admin.service";
import type { NextFunction, Request, Response } from "express";

class AdminController {
    constructor(private readonly adminService: AdminService) {}

    public blockUser = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        try {
            const user = await this.adminService.blockUser(req.params.id);

            return res.status(Status.success).json({
                success: true,
                message: "user blocked successfully",
                user,
            });
        } catch (err) {
            next(err);
        }
    };

    public unblockUser = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        try {
            const user = await this.adminService.unblockUser(req.params.id);

            return res.status(Status.success).json({
                success: true,
                message: "user unblocked successfully",
                user,
            });
        } catch (err) {
            next(err);
        }
    };
}

export default AdminController;

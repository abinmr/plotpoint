import Status from "@/constants/status";
import type AdminService from "@/service/admin.service";
import type { Request, Response } from "express";

class AdminController {
    constructor(private readonly adminService: AdminService) {}

    public blockUser = async (req: Request<{ id: string }>, res: Response) => {
        try {
            await this.adminService.blockUser(req.params.id);

            return res.status(Status.success).json({ success: true, message: "user blocked successfully" });
        } catch (err) {
            if (err instanceof Error) {
                return res.status(Status.serverError).json({ success: false, message: "server error", error: err.message });
            }

            console.error(err);
            return res.status(Status.serverError).json({ success: false, message: "server error" });
        }
    };

    public unblockUser = async (req: Request<{ id: string }>, res: Response) => {
        try {
            await this.adminService.unblockUser(req.params.id);

            return res.status(Status.success).json({ success: true, message: "user unblocked successfully" });
        } catch (err) {
            if (err instanceof Error) {
                return res.status(Status.serverError).json({ success: false, message: "server error", error: err.message });
            }
            console.error(err);
            return res.status(Status.serverError).json({ success: false, message: "server error" });
        }
    };
}

export default AdminController;

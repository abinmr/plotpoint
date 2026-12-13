import AdminController from "@/controller/admin.controller";
import authenticateUser, { adminAuthorized } from "@/middleware/auth.middleware";
import AdminRepository from "@/repository/admin.repository";
import AdminService from "@/service/admin.service";
import { Router } from "express";

const router = Router();

const adminRepository = new AdminRepository();
const adminService = new AdminService(adminRepository);
const adminController = new AdminController(adminService);

router.get("/user/block/:id", authenticateUser, adminAuthorized, adminController.blockUser);

router.post("/user/unblock/:id", authenticateUser, adminAuthorized,adminController.unblockUser);

export default router;

import Status from "@/constants/status";
import type { IAdminRepository } from "@/repository/admin.repository";
import { AppError } from "@/utils/app-error";

class AdminService {
    constructor(private readonly adminRepository: IAdminRepository) {}

    public async blockUser(id: string) {
        const user = await this.adminRepository.blockUser(id);
        if (!user) {
            throw new AppError(Status.notFound, "user not found");
        }

        return user;
    }

    public async unblockUser(id: string) {
        const user = await this.adminRepository.unblockUser(id);
        if (!user) {
            throw new AppError(Status.notFound, "user not found");
        }

        return user;
    }
}

export default AdminService;

import type { IAdminReposiotry } from "@/repository/admin.repository";

class AdminService {
    constructor(private readonly adminRepository: IAdminReposiotry) {}

    public async blockUser(id: string) {
        const user = await this.adminRepository.blockUser(id);
        if (!user) {
            throw new Error("user not found");
        }

        return user;
    }

    public async unblockUser(id: string) {
        const user = await this.adminRepository.unblockUser(id);
        if (!user) {
            throw new Error("user not found");
        }

        return user;
    }
}

export default AdminService;

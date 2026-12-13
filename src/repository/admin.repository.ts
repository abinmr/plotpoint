import { prisma } from "@/config/prisma";
import User from "@/model/user.model";
import type { AdminUserType } from "./user.repository";

export interface IAdminRepository {
    blockUser(id: string): Promise<AdminUserType | null>;
    unblockUser(id: string): Promise<AdminUserType | null>;
}

const adminUserSelect = {
    id: true,
    username: true,
    email: true,
    isBlocked: true,
    role: true,
} as const;

class AdminRepository implements IAdminRepository {
    private async setBlockedStatus(id: string, isBlocked: boolean): Promise<AdminUserType | null> {
        const existing = await prisma.user.findUnique({
            where: { id },
            select: { id: true },
        });
        if (!existing) return null;

        const previousMongoUser = await User.findOne({ pgId: id });
        let mongoUpdated = false;

        try {
            return await prisma.$transaction(async (tx) => {
                const updated = await tx.user.update({
                    where: { id },
                    data: { isBlocked },
                    select: adminUserSelect,
                });

                await User.findOneAndUpdate(
                    { pgId: id },
                    { isBlocked },
                    { new: true, runValidators: true },
                );
                mongoUpdated = true;

                return updated;
            });
        } catch (err) {
            // Restore previous isBlocked value instead of deleting the user from MongoDB
            if (mongoUpdated && previousMongoUser) {
                await User.findOneAndUpdate(
                    { pgId: id },
                    { isBlocked: previousMongoUser.isBlocked },
                ).catch(console.error);
            }
            throw err;
        }
    }

    public async blockUser(id: string): Promise<AdminUserType | null> {
        return this.setBlockedStatus(id, true);
    }

    public async unblockUser(id: string): Promise<AdminUserType | null> {
        return this.setBlockedStatus(id, false);
    }
}

export default AdminRepository;

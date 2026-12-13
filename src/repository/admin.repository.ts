import { prisma } from "@/config/prisma";
import User from "@/model/user.model";
import type { AdminUserType } from "./user.repository";

export interface IAdminReposiotry {
    blockUser(id: string): Promise<AdminUserType | null>;
    unblockUser(id: string): Promise<AdminUserType | null>;
}

class AdminRepository implements IAdminReposiotry {
    public async blockUser(id: string): Promise<AdminUserType | null> {
        let mongoCreateId: string | null = null;
        try {
            const blockedUser = await prisma.$transaction(async (tx) => {
                const result = await tx.user.update({
                    where: { id },
                    data: { isBlocked: true },
                });

                await User.findOneAndUpdate({ pgId: id }, { isBlocked: true });
                mongoCreateId = result.id;

                return result;
            });

            return blockedUser;
        } catch (err) {
            if (mongoCreateId) {
                await User.findOneAndDelete({ pgId: mongoCreateId }).catch(console.error);
            }
            console.error(err);
            throw err;
        }
    }

    public async unblockUser(id: string): Promise<AdminUserType | null> {
        let mongoCreateId: string | null = null;
        try {
            const blockedUser = await prisma.$transaction(async (tx) => {
                const result = await tx.user.update({
                    where: { id },
                    data: { isBlocked: false },
                });

                await User.findOneAndUpdate({ pgId: id }, { isBlocked: false });
                mongoCreateId = result.id;

                return result;
            });

            return blockedUser;
        } catch (err) {
            if (mongoCreateId) {
                await User.findOneAndDelete({ pgId: mongoCreateId }).catch(console.error);
            }
            console.error(err);
            throw err;
        }
    }
}

export default AdminRepository;

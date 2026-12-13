import { prisma } from "@/config/prisma";
import User from "@/model/user.model";

export type UserRole = "user" | "admin"

export interface UserType {
    id: string;
    username: string;
    email: string;
}

export interface AdminUserType extends UserType {
    isBlocked: boolean;
    role: UserRole;
}

export interface UserAuthType extends UserType {
    password: string;
    isBlocked: boolean;
    role: UserRole;
}

export interface CreateUserInput {
    username: string;
    email: string;
    password: string;
}

export interface UpdateUserInput {
    username?: string;
    email?: string;
    isBlocked?: boolean;
}

export interface IUserRepository {
    create(data: CreateUserInput): Promise<UserType>;
    findById(id: string): Promise<UserType | null>;
    findByEmail(email: string): Promise<UserType | null>;
    findAuthByEmail(email: string): Promise<UserAuthType | null>;
    findAllForAdmin(): Promise<AdminUserType[]>;
    findByIdForAdmin(id: string): Promise<AdminUserType | null>;
    update(id: string, data: UpdateUserInput): Promise<UserType | null>;
    delete(id: string): Promise<UserType | null>;
}

const publicUserSelect = {
    id: true,
    username: true,
    email: true,
} as const;

const adminUserSelect = {
    ...publicUserSelect,
    isBlocked: true,
    role: true,
} as const;

class UserRepository implements IUserRepository {
    public async create(data: CreateUserInput): Promise<UserType> {
        let mongoCreatedPgId: string | null = null;

        try {
            return await prisma.$transaction(async (tx) => {
                const pgUser = await tx.user.create({
                    data,
                    select: publicUserSelect,
                });

                await User.create({
                    pgId: pgUser.id,
                    username: data.username,
                    email: data.email,
                    password: data.password,
                });
                mongoCreatedPgId = pgUser.id;

                return pgUser;
            });
        } catch (err) {
            if (mongoCreatedPgId) {
                await User.findOneAndDelete({ pgId: mongoCreatedPgId }).catch(console.error);
            }
            throw err;
        }
    }

    public async findById(id: string): Promise<UserType | null> {
        return prisma.user.findUnique({
            where: { id },
            select: publicUserSelect,
        });
    }

    public async findByEmail(email: string): Promise<UserType | null> {
        return prisma.user.findUnique({
            where: { email },
            select: publicUserSelect,
        });
    }

    public async findAuthByEmail(email: string): Promise<UserAuthType | null> {
        return prisma.user.findUnique({
            where: { email },
            select: {
                ...publicUserSelect,
                password: true,
                isBlocked: true,
                role: true,
            },
        });
    }

    public async findAllForAdmin(): Promise<AdminUserType[]> {
        return prisma.user.findMany({
            select: adminUserSelect,
        });
    }

    public async findByIdForAdmin(id: string): Promise<AdminUserType | null> {
        return prisma.user.findUnique({
            where: { id },
            select: adminUserSelect,
        });
    }

    public async update(id: string, data: UpdateUserInput): Promise<UserType | null> {
        const existing = await this.findById(id);
        if (!existing) return null;

        const previousMongoUser = await User.findOne({ pgId: id });
        let mongoUpdated = false;

        try {
            return await prisma.$transaction(async (tx) => {
                const pgUser = await tx.user.update({
                    where: { id },
                    data,
                    select: publicUserSelect,
                });

                await User.findOneAndUpdate({ pgId: pgUser.id }, data, {
                    new: true,
                    runValidators: true,
                });
                mongoUpdated = true;

                return pgUser;
            });
        } catch (err) {
            if (mongoUpdated && previousMongoUser) {
                await User.findOneAndUpdate(
                    { pgId: id },
                    {
                        username: previousMongoUser.username,
                        email: previousMongoUser.email,
                        isBlocked: previousMongoUser.isBlocked,
                    },
                ).catch(console.error);
            }
            throw err;
        }
    }

    public async delete(id: string): Promise<UserType | null> {
        return prisma.$transaction(async (tx) => {
            const existing = await tx.user.findUnique({
                where: { id },
                select: { id: true },
            });
            if (!existing) return null;

            const deleted = await tx.user.delete({
                where: { id },
                select: publicUserSelect,
            });

            await User.findOneAndDelete({ pgId: id });
            return deleted;
        });
    }
}

export default UserRepository;

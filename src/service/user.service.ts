import jwt from "jsonwebtoken";
import env from "@/config/env";
import type { IUserRepository, AdminUserType, UserType } from "@/repository/user.repository";
import type { LoginInput, SignupInput } from "@/schema/user.schema";
import { AppError } from "@/utils/app-error";

class UserService {
    constructor(private readonly userRepository: IUserRepository) {}

    public async signup(data: SignupInput): Promise<UserType> {
        const existingUser = await this.userRepository.findByEmail(data.email);
        if (existingUser) {
            throw new AppError(409, "Email is already registered");
        }

        const hashedPassword = await Bun.password.hash(data.password);
        return this.userRepository.create({ ...data, password: hashedPassword });
    }

    public async login(data: LoginInput): Promise<{ token: string; user: UserType }> {
        const authUser = await this.userRepository.findAuthByEmail(data.email);
        if (!authUser) {
            throw new AppError(401, "Invalid email or password");
        }

        const isValid = await Bun.password.verify(data.password, authUser.password);
        if (!isValid) {
            throw new AppError(401, "Invalid email or password");
        }

        if (authUser.isBlocked) {
            throw new AppError(403, "Your account is blocked");
        }

        const token = jwt.sign(
            { userId: authUser.id, email: authUser.email },
            env.JWT_SECRET,
            { expiresIn: "1d" },
        );

        const { password: _, isBlocked: __, ...user } = authUser;
        return { token, user };
    }

    public async getById(id: string): Promise<UserType> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new AppError(404, "User not found");
        }

        return user;
    }

    public async getByEmail(email: string): Promise<UserType | null> {
        return this.userRepository.findByEmail(email);
    }

    public async getAllForAdmin(): Promise<AdminUserType[]> {
        return this.userRepository.findAllForAdmin();
    }

    public async getByIdForAdmin(id: string): Promise<AdminUserType> {
        const user = await this.userRepository.findByIdForAdmin(id);
        if (!user) {
            throw new AppError(404, "User not found");
        }

        return user;
    }
}

export default UserService;

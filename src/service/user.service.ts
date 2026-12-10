import jwt from "jsonwebtoken";
import type { Users } from "@/model/user.model";
import type { IUserRepository } from "@/repository/user.repository";
import env from "@/config/env";
import mongoose from "mongoose";

class UserService {
    constructor(private readonly useRepository: IUserRepository) {}

    public async signup(data: Users) {
        const existingUser = await this.useRepository.findByEmail(data.email);
        if (existingUser) {
            throw new Error("Email is already registered");
        }

        const hashedPassword = await Bun.password.hash(data.password);
        const session = await mongoose.startSession();
        session.startTransaction();
        try {
            const user = await this.useRepository.create({ ...data, password: hashedPassword });
        } catch (err) {}

        return user;
    }

    public async login(data: Omit<Users, "username">) {
        const user = await this.useRepository.findByEmail(data.email, true);
        if (!user) {
            throw new Error("Invalid email or password");
        }

        const isValid = await Bun.password.verify(data.password, user.password);

        if (!isValid) {
            throw new Error("Invalid email or password");
        }

        const token = jwt.sign({ userId: user._id.toString(), email: user.email }, env.JWT_SECRET, { expiresIn: "1d" });

        return { token };
    }

    public async getById(id: string) {
        const user = await this.useRepository.findById(id);
        if (!user) {
            throw new Error("User not found");
        }

        return user;
    }

    public async getByEmail(email: string) {
        return this.useRepository.findByEmail(email);
    }
}

export default UserService;

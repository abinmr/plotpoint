import type { Users, UserDocument } from "@/model/user.model";
import User from "@/model/user.model";

export interface IUserRepository {
    create(data: Users): Promise<UserDocument>;
    findById(id: string): Promise<UserDocument | null | undefined>;
    findByEmail(email: string, includePassword?: boolean): Promise<UserDocument | null | undefined>;
    update(id: string, data: Partial<Users>): Promise<UserDocument | null>;
    delete(id: string): Promise<UserDocument | null>;
}

class UserRepository implements IUserRepository {
    async create(data: Users): Promise<UserDocument> {
        return await User.create(data);
    }

    async findById(id: string): Promise<UserDocument | null | undefined> {
        return User.findById(id);
    }

    async findByEmail(email: string, includePassword = false): Promise<UserDocument | null | undefined> {
        const query = User.findOne({ email: email });
        if (includePassword) {
            query.select("+password");
        }
        return await query;
    }

    async update(id: string, data: Partial<Users>): Promise<UserDocument | null> {
        return User.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }

    async delete(id: string): Promise<UserDocument | null> {
        return User.findByIdAndDelete(id);
    }
}

export default UserRepository;

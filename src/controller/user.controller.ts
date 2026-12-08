import type { Request, Response } from "express";
import type UserService from "@/service/user.service";
import userSchema, { loginSchema } from "@/schema/user.schema";
import type { Users } from "@/model/user.model";
import z from "zod";

type LoginType = Omit<Users, "username">

class UserController {
    constructor(private readonly userService: UserService) { }

    public signup = async (req: Request<{}, unknown, Users>, res: Response) => {
        try {
            const parsedResult = userSchema.safeParse(req.body)
            if (!parsedResult.success) {
                return res.status(409).json({ success: false, errors: z.flattenError(parsedResult.error).formErrors });
            }
            const user = await this.userService.getByEmail(req.body.email);
            if (user) {
                return res.status(409).json({ success: false, error: "user already exists" });
            }

            const newUser = await this.userService.signup(parsedResult.data);
            return res.status(201).json({ success: true, message: "user created successfully", user: newUser })
        } catch (err) {
            console.error(err);
        }
    }

    public login = async (req: Request<{}, unknown, LoginType>, res: Response) => {
        try {
            const parsedResult = loginSchema.safeParse(req.body);
            if (!parsedResult.success) {
                return res.status(408).json({ success: false, error: z.flattenError(parsedResult.error).fieldErrors })
            }

            const token = await this.userService.login(req.body);
            return res.status(200).json({ success: true, token })
        } catch (err) {
            console.error(err);
        }
    }
}

export default UserController;


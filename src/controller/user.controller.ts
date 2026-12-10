import type { NextFunction, Request, Response } from "express";
import type UserService from "@/service/user.service";
import userSchema, {
    loginSchema,
    type LoginInput,
    type SignupInput,
} from "@/schema/user.schema";
import z from "zod";

class UserController {
    constructor(private readonly userService: UserService) {}

    public signup = async (
        req: Request<{}, unknown, SignupInput>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            const parsedResult = userSchema.safeParse(req.body);
            if (!parsedResult.success) {
                return res.status(400).json({
                    success: false,
                    errors: z.flattenError(parsedResult.error).fieldErrors,
                });
            }

            const newUser = await this.userService.signup(parsedResult.data);
            return res.status(201).json({
                success: true,
                message: "user created successfully",
                user: newUser,
            });
        } catch (err) {
            next(err);
        }
    };

    public login = async (
        req: Request<{}, unknown, LoginInput>,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            const parsedResult = loginSchema.safeParse(req.body);
            if (!parsedResult.success) {
                return res.status(400).json({
                    success: false,
                    errors: z.flattenError(parsedResult.error).fieldErrors,
                });
            }

            const result = await this.userService.login(parsedResult.data);
            return res.status(200).json({ success: true, ...result });
        } catch (err) {
            next(err);
        }
    };
}

export default UserController;


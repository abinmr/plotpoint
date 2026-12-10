import z from "zod";

const userSchema = z.object({
    username: z.string().trim().min(1, "username is required"),
    email: z.email("please provide a valid email").toLowerCase(),
    password: z.string().min(1, "password is required"),
});

export const loginSchema = userSchema.omit({ username: true });

export type SignupInput = z.infer<typeof userSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

export default userSchema;

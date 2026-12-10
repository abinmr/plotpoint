import z from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().positive().default(3000),
    DATABASE_URL: z.string().min(1),
    MONGODB_URI: z.string().min(1),
    JWT_SECRET: z.string().min(1),
});

const env = envSchema.parse(process.env);
export default env;

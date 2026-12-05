import z from "zod";

const envSchema = z.object({
    PORT: z.coerce.number(),
    MONGODB_URI: z.string(),
});

const env = envSchema.parse(process.env);
export default env;

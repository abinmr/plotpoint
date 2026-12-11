import z from "zod";

const blogSchema = z.object({
    title: z.string().min(1, "title is required").trim(),
    description: z.string().min(1, "description is required").trim(),
});

export default blogSchema;

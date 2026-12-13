import Status from "@/constants/status";
import z from "zod";
import { type BlogInput } from "@/repository/blog.repository";
import blogSchema from "@/schema/blog.schema";
import type BlogService from "@/service/blog.service";
import type { Request, Response } from "express";

class BlogController {
    constructor(private readonly blogService: BlogService) {}

    public create = async (req: Request<{}, unknown, BlogInput>, res: Response) => {
        const validateResult = blogSchema.safeParse(req.body);

        if (!validateResult.success) {
            return res.status(Status.unprocessableContent).json({
                success: false,
                message: "failed to process data",
                error: z.flattenError(validateResult.error).formErrors,
            });
        }

        try {
            const blog = await this.blogService.createBlog(req.body);

            return res.status(Status.success).json({ success: true, message: "blog created successfully", blog });
        } catch (err) {
            console.error(err);
            if (err instanceof Error) {
                return res.status(Status.serverError).json({ success: false, message: "Failed to create blog", error: err.message });
            }

            return res.status(Status.serverError).json({ success: false, message: "server error" });
        }
    };

    public getAllBlogs = async (req: Request, res: Response) => {
        try {
            const blogs = await this.blogService.findAllBlog();
            return res.status(Status.success).json({ success: true, blogs });
        } catch (err) {
            console.error(err);
            return res.status(Status.serverError).json({ success: false, message: "server error" });
        }
    };

    public getBlog = async (req: Request<{ id: string }>, res: Response) => {
        try {
            const blog = await this.blogService.findById(req.params.id);
            return res.status(Status.success).json({ success: true, blog });
        } catch (err) {
            console.error(err);
            if (err instanceof Error) {
                return res.status(Status.serverError).json({ success: false, message: "cannot find blog", error: err.message });
            }

            return res.status(Status.serverError).json({ success: false, message: "server error" });
        }
    };

    public updateBlog = async (req: Request<{ id: string }, unknown, BlogInput>, res: Response) => {
        try {
            const updatedBlog = await this.blogService.updateBlog(req.params.id, req.body);
            return res.status(Status.success).json({ success: true, message: "blog updated successfully", updatedBlog });
        } catch (err) {
            console.error(err);
            if (err instanceof Error) {
                return res.status(Status.serverError).json({ success: false, message: "Failed to updated blog", error: err.message });
            }

            return res.status(Status.serverError).json({ success: false, message: "server error" });
        }
    };

    public deleteBlog = async (req: Request<{ id: string }>, res: Response) => {
        try {
            const deletedBLog = await this.blogService.deleteBlog(req.params.id);
            return res.status(Status.success).json({ success: true, message: "blog deleted successfully ", blog: deletedBLog });
        } catch (err) {
            console.error(err);
            if (err instanceof Error) {
                return res.status(Status.serverError).json({ success: false, message: "failed to delete blog", error: err.message });
            }

            return res.status(Status.serverError).json({ success: false, message: "server error" });
        }
    };
}

export default BlogController;

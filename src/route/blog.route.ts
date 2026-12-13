import BlogController from "@/controller/blog.controller";
import authenticateUser from "@/middleware/auth.middleware";
import BlogRepository from "@/repository/blog.repository";
import BlogService from "@/service/blog.service";
import { Router } from "express";

const router = Router();

const blogRepository = new BlogRepository();
const blogService = new BlogService(blogRepository);
const blogController = new BlogController(blogService);

router.post("/blog", authenticateUser, blogController.create);

router.get("/blog/:id", authenticateUser, blogController.getBlog);

router.get("/blog", authenticateUser, blogController.getAllBlogs);

router.put("/blog/:id", authenticateUser, blogController.updateBlog);

router.delete("/blog/:id", authenticateUser, blogController.deleteBlog);

export default router;

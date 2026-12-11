import BlogController from "@/controller/blog.controller";
import authenticateUser from "@/middleware/auth.middleware";
import BlogRepository from "@/repository/blog.repository";
import BlogService from "@/service/blog.service";
import { Router } from "express";

const router = Router();

const blogRepository = new BlogRepository();
const blogService = new BlogService(blogRepository);
const blogController = new BlogController(blogService);

router.use(authenticateUser);

router.post("/blog", blogController.create);

router.get("/blog/:id", blogController.getBlog);

router.put("/blog/:id", blogController.updateBlog);

router.delete("/blog/:id", blogController.deleteBlog);

export default router;

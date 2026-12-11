import BlogController from "@/controller/blog.controller";
import { Router } from "express";

const router = Router();

const blogController = new BlogController();

router.post("/blog", blogController.create);

export default router;

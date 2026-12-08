import UserController from "@/controller/user.controller";
import UserRepository from "@/repository/user.repository";
import UserService from "@/service/user.service";
import { Router } from "express";

const router = Router();
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.post("/signup", userController.signup);
router.post("/login", userController.login);

export default router;


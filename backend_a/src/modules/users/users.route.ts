import { Router } from "express";
import { userController } from "./users.controller.js";

const router = Router();
router.post("/register", userController.addNewUser);
router.post("/login", userController.userLogin);


export default router

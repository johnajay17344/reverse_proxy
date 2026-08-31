import { authGuard } from "../../middleware/auth.middleware.js";
import { Router } from "express";
import { postController } from "./post.controller.js";




const router = Router();
router.post("/addPost", authGuard, postController.addNewpost)




export default router

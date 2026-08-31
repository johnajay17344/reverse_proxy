import { addPost } from "./post.service.js";
import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware.js"; // wherever you defined i

export const postController = {
  addNewpost: async (req: AuthRequest, res: Response) => {
    try {
      const { content, title } = req.body;
      const userId = (req.user as { id: number })?.id;

      const newpost = await addPost({ id: userId, content, title });
      res.status(201).json({ message: "post added successfully", post: newpost });
    } catch (error) {
      console.error("something went wrong", error);
      res.status(500).json({ message: "something went wrong" });
    }
  },
};

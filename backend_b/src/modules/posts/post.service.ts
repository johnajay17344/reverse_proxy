import { Userpost } from "../../types/post.js"
import { databasePool } from "../../config/database.js"



export const addPost = async ({ id, content, title }: Userpost) => {
  try {
    if (!content || !title) return "field cannot be empty";
    const [result] = await databasePool.execute(
      `INSERT INTO posts (user_id, title, content) VALUES (?, ?, ?)`,
      [id, title, content]
    );
    return result;
  } catch (error) {
    console.log("something went wrong", error);
    throw error;
  }
};

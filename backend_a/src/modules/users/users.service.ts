import { User } from "../../types/users.js";
import { databasePool } from "../../config/database.js";
import { RowDataPacket } from "mysql2";
import { createToken } from "../../utils/jwt.js";

interface UserRow extends RowDataPacket{
  id: string
  name: string;
  email: string;
}

export const addUser = async ({ name, email }: User) => {
  try {
    if (!name || !email) throw new Error("field cannot be empty")

    const [rows] = await databasePool.execute<UserRow[]>(
      `SELECT id from users where email = ? Limit 1 `,
      [email]
    )
    if (rows.length > 0) throw new Error("user already exist");
    const [result] = await databasePool.execute(
      `INSERT INTO users(name,email) VALUES (?, ?)`,
      [name,email]
    );
    return result

  } catch (error) {
    console.error("something went wrong", error)
    throw error
  }
};

export const loginUser = async (email: string) => {
  try {
    if (!email) throw new Error("field cannot be empty");
    const [rows] = await databasePool.execute<UserRow[]>(
      `SELECT id from users where email = ? limit 1`,
      [email]
    )
    if (rows.length === 0) throw new Error("user not found")
      
    const user = rows[0]?.id
    const token = createToken({ id: user })
    return token

  } catch (error) {
  console.log("something went wrong",error)
    throw error
  }
}

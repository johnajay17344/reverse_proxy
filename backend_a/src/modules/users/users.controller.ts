import { addUser,loginUser } from "./users.service.js";
import { Request,Response } from "express";


export const userController = {
  addNewUser: async (req: Request, res: Response)=>{
    try {
      const { name, email } = req.body
        const newuser = await addUser({name,email})
          res.status(201).json({message:"user registered succesfully"})
      return newuser
    } catch (error) {
      console.error("something went wrong", error);
      res.status(500).json({ message: "something went wrong" });
    }
  },

  userLogin: async (req: Request, res: Response) => {
    try {
      const { email } = req.body
      if (!email) return "user not found"

      const login =  await loginUser(email)
      res.status(200).json({ 
        message: "successfully login" ,
      },
    )
      return login
    }
    catch (error) {
      console.error("something went wrong", error);
      res.status(500).json({ message: "something went wrong" })
     }
  }
}

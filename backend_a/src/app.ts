import express from "express"
import router from "./modules/users/users.route.js";

const app = express()
app.use(express.json())

  app.use("/api/users", router);

app.get("/", (req, res) => {
  try {
    res.status(200).json({ message: "app running succesfully" })
  } catch (error) {
    console.log(error)
  }
});
export default app

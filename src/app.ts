import express from "express"
import { routeList } from "./type.js";
import { forwardTo } from "./middleware/proxy.js";
const app = express()

app.use("/api/users", (req, res) => forwardTo(req, res, routeList["/api/users"]));
app.use("/api/posts", (req, res) => forwardTo(req, res, routeList["/api/posts"]));
export default app;

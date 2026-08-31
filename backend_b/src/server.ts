import "dotenv/config"
import app from "./app.js";
import { databasePool } from "./config/database.js";

const PORT = process.env.PORT || 4002
const startServer = async () => {
  try {
    const connection = await databasePool.getConnection();
    console.log("Database connected successfully");
    connection.release();

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};
startServer()

import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`Reverse proxy is listening on port ${PORT}`);
  });
};

startServer();

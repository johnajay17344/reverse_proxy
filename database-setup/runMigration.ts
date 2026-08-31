import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { databasePool } from "./config/database.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const runMigration = async () => {
  try {
    const schemaPath = path.join(__dirname, "./schema.sql");
    const schema = fs.readFileSync(schemaPath, "utf-8");
    await databasePool.query(schema);
    console.log("Schema applied successfully");
  } catch (error) {
    console.error("Migration failed:", error);
  } finally {
    await databasePool.end();
  }
};

runMigration();

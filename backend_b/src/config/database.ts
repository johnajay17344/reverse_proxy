import "dotenv/config"
import mysql from "mysql2"


export const databasePool = mysql.createPool({
  database:process.env.DATABASE_NAME as string,
  host: process.env.DATABASE_HOST as string,
  user:process.env.DATABASE_USERNAME as string,
  port: Number(process.env.DATABASE_PORT),
  password: process.env.DATABASE_PASSWORD as string,
  waitForConnections:true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: true,
}).promise()

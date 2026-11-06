
import { createPool } from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

console.log("Database configuration check:", {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_DATABASE,
    passwordLoaded: process.env.DB_PASSWORD !== undefined
});

const pool = createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10
});

pool.getConnection()
    .then(connection => {
        console.log("MySQL Connected Successfully!");
        connection.release();
    })
    .catch(error => {
        console.error("MySQL Connection Failed:", error.message);
    });

export default pool;

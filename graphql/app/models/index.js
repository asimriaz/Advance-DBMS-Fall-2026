import mongoose from "mongoose"
import pg from "pg"
const { Pool } = pg
import { Mark } from "./Mark.js"
import { Grade } from "./Grade.js"
// import { Head } from "./Head.js"
// import { Student } from "./Student.js"

(async () => {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/recapsheet");
})();

export const ndb = {
    // Student,
    Mark,
    Grade,
    // Head,
};

// export const db = new Pool({
//     connectionString: process.env.DATABASE_URL,
//     ssl: {
//         rejectUnauthorized: false,
//     },
// });

export const rdb = new Pool({
    user: process.env.DB_USER || "postgres",
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_NAME || "recapsheet",
    password: process.env.DB_PASSWORD || "demo@428",
    port: Number(process.env.DB_PORT || 5432),
    //options: "-c search_path=exams",
});

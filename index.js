import express from "express";
import { connectDB } from "./DB/connection.js";
import languageRouter from "./src/modules/language/language.router.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// CORS
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);

app.use(express.json());

// Connect to DB
await connectDB();

// APIs
app.use("/", languageRouter);

// handle not found page
app.use((req, res, next) => {
  return res.status(404).json({ success: false, msg: "Page not found" });
});

// Global error handling
app.use((error, req, res, next) => {
  const statusCode = error.cause || 500;
  console.error("GLOBAL ERROR HANDLER:", error);
  return res
    .status(statusCode)
    .json({ success: false, msg: error.message, stack: error.stack });
});

app.listen(port, () => console.log(`App listening on port ${port}!`));

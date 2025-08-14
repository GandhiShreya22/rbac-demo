import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import protectedRoutes from "./routes/protected.js";
import { initDB } from "./models/index.js";

dotenv.config();
const port = "5000";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);

// simple error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res
    .status(err.statusCode || 500)
    .json({ message: err.message || "Something went wrong" });
});

initDB().then(() => {
  app.listen(process.env.PORT, () =>
    console.log(`API running on http://localhost:${process.env.PORT}`)
  );
});

module.exports = app;
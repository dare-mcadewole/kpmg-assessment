import "dotenv/config";
import express from "express";
import cors from "cors";
import authRouter from "./modules/auth/auth.router";
import taskRouter from "./modules/tasks/tasks.router";
import userRouter from "./modules/users/users.router";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/health", (req, res) => {
  res.status(200).json({
    name: "KPMG API",
    version: "1.0.0",
    ok: true,
  });
});

// Register routers
app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/users", userRouter);

// Handle not found
app.use((_req, res) => res.status(404).json({ error: "Route not found" }));

const PORT = +(process.env.PORT || 3001);
app.listen(PORT, () => {
  console.log(`KPMG API server running on port, ${PORT}`);
});

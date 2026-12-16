import "dotenv/config";
import express from "express";
import authRouter from "./modules/auth/auth.router";
import taskRouter from "./modules/tasks/tasks.router";
import userRouter from "./modules/users/users.router";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api", (req, res) => {
  res.status(200).json({
    name: "KPMG API",
    version: "1.0.0",
  });
});

// Register routers
app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/users", userRouter);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`KPMG API server running on port, ${PORT}`);
});

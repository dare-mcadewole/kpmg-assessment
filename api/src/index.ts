import "dotenv/config";
import express from "express";
import authRouter from "./modules/auth/auth.router";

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

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`KPMG API server running on port, ${PORT}`);
});

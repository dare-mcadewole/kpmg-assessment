import { Router } from "express";

const authRouter = Router();

authRouter.post("/login", (req, res) => {
  res.status(200).json({
    success: true,
    data: {},
  });
});

export default authRouter;

import { Router } from "express";

const userRouter = Router();

userRouter.get("/:id/tasks", (req, res) => {
  res.status(200).json({
    success: true,
    data: [],
  });
});

export default userRouter;

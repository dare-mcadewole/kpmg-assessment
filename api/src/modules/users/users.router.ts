import { Router } from "express";
import z from "zod";
import { newUserSchema } from "./user.validation";
import { createUser } from "./users.repository";

const userRouter = Router();

userRouter.post("/", async (req, res) => {
  const data = req.body;
  const isValid = z.safeParse(newUserSchema, data);
  if (isValid.success) {
    const row = await createUser(data);
    if (row) {
      res.status(201).json({
        success: true,
        data: row,
      });
    } else {
      res.status(400).json({
        success: true,
        error: "Could not create user",
      });
    }
  } else {
    res.status(400).json({
      success: false,
      error: z.prettifyError(isValid.error),
    });
  }
});

userRouter.get("/:id/tasks", (req, res) => {
  res.status(200).json({
    success: true,
    data: [],
  });
});

export default userRouter;

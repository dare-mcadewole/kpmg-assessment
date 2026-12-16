import { Router } from "express";
import z from "zod";
import { authUserSchema } from "../users/user.validation";
import { authenticateUser } from "../users/users.repository";
import jwt from "jsonwebtoken";

const authRouter = Router();

authRouter.post("/login", async (req, res) => {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    res.status(500).json({
      success: false,
      error: "Server unable to authenticate at this moment",
    });
    return;
  }

  const data = req.body;
  const isValid = z.safeParse(authUserSchema, data);
  if (isValid.success) {
    const authenticatedUser = await authenticateUser(data);
    if (authenticatedUser) {
      const authToken = jwt.sign(
        {
          data: {
            sub: authenticatedUser.userid,
            name: authenticatedUser.name,
          },
        },
        jwtSecret,
        { expiresIn: "2h" },
      );

      res.status(200).json({
        success: true,
        data: {
          token: authToken,
          user: authenticatedUser,
        },
      });
    } else {
      res.status(422).json({
        success: false,
        data: null,
        error: "Invalid login credentials",
      });
    }
  } else {
    res.status(400).json({
      success: false,
      data: z.prettifyError(isValid.error),
    });
  }
});

export default authRouter;

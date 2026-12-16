import { Router } from "express";

const taskRouter = Router();

taskRouter
  .route("/")
  .get((req, res) => {
    res.status(200).json({
      success: true,
      data: [],
    });
  })
  .post((req, res) => {
    res.status(200).json({
      success: true,
      data: {},
    });
  });

taskRouter
  .route("/:id")
  .put((req, res) => {
    res.status(200).json({
      success: true,
      data: {},
    });
  })
  .delete((req, res) => {
    res.status(200).json({
      success: true,
      data: {},
    });
  });

export default taskRouter;

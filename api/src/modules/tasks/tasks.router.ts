import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "./tasks.repository";
import z from "zod";
import { newTaskSchema } from "./tasks.validation";
import { getUserById } from "../users/users.repository";

const taskRouter = Router();

taskRouter
  .route("/")
  .get(async (req, res) => {
    const tasks = await getTasks(req.query);
    res.status(200).json({
      success: true,
      data: tasks,
    });
  })
  .post(async (req, res) => {
    const data = req.body;
    const isValid = z.safeParse(newTaskSchema, data);
    if (isValid.success) {
      if (data.AssignedTo) {
        const assignedTo = await getUserById(data.AssignedTo);
        if (!assignedTo) {
          return res.status(404).json({
            success: false,
            error: "The user to be assigned the task does not exist",
          });
        }
      }

      const createdTask = await createTask(data);
      if (createdTask) {
        res.status(201).json({
          success: true,
          data: createdTask,
        });
      } else {
        res.status(422).json({
          success: false,
          error: "Could not create task",
        });
      }
    } else {
      res.status(400).json({
        success: false,
        data: null,
        error: z.prettifyError(isValid.error),
      });
    }
  });

taskRouter
  .route("/:id")
  .put(async (req, res) => {
    const updated = await updateTask(+req.params.id, req.body.status);
    if (updated) {
      res.status(200).json({
        success: true,
        data: updated,
      });
    } else {
      res.status(404).json({
        success: false,
        error: "Could not find a task with the provided ID",
      });
    }
  })
  .delete(async (req, res) => {
    const del = await deleteTask(+req.params.id);
    if (del) {
      res.status(200).json({
        success: true,
        data: req.params.id,
      });
    } else {
      res.status(404).json({
        success: false,
        error: "Could not find a task with the provided ID",
      });
    }
  });

export default taskRouter;

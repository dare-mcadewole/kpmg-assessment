import { QueryResult } from "pg";
import { pool } from "../../db";
import { NewTask } from "./tasks.validation";

export async function createTask(task: NewTask) {
  const createdTask = await pool.query(
    "INSERT INTO Tasks(Title, Description, Status, Priority, EstimatedHours, AssignedTo, CreatedBy) VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING *",
    [
      task.Title,
      task.Description,
      task.Status,
      task.Priority,
      task.EstimatedHours,
      task.AssignedTo,
      // Ideally, the `createdBy` ID should be extracted from the jwt automatically and supplied here.
      "1",
    ],
  );
  return createdTask.rows[0] ?? null;
}

export async function getTasks(filters?: {
  status?: NewTask["Status"];
  page?: number;
  limit?: number;
}) {
  let tasks: QueryResult<any>;

  console.log("FILTERS: ", filters);
  if (filters?.status) {
    tasks = await pool.query("SELECT * FROM tasks WHERE status=$1", [
      filters.status,
    ]);
  } else {
    tasks = await pool.query("SELECT * FROM tasks");
  }

  return tasks.rows;
}

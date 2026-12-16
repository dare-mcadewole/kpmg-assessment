import z from "zod";

export const newTaskSchema = z.object({
  Title: z.string(),
  Description: z.string().optional(),
  Status: z.enum(["pending", "completed"]),
  Priority: z.enum(["low", "medium", "high"]),
  EstimatedHours: z.number(),
  AssignedTo: z.string().optional(),
});
export type NewTask = z.infer<typeof newTaskSchema>;

import z from "zod";

export const userSchema = z.object({
  UserID: z.string(),
  Name: z.string(),
  Email: z.email(),
  Password: z.string(),
  CreatedAt: z.date(),
  UpdatedAt: z.date(),
});
export type User = z.infer<typeof userSchema>;

export const newUserSchema = z.object({
  Name: z.string(),
  Email: z.email(),
  Password: z.string(),
});
export type NewUser = z.infer<typeof newUserSchema>;

export const authUserSchema = z.object({
  Email: z.email(),
  Password: z.string(),
});
export type AuthUser = z.infer<typeof authUserSchema>;

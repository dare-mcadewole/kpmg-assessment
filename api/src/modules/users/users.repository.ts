import { pool } from "../../db";
import { AuthUser, NewUser, User } from "./user.validation";
import bcrypt from "bcrypt";

export async function createUser(
  user: NewUser,
): Promise<Omit<User, "Password">> {
  const hashedPassword = bcrypt.hashSync(user.Password, 10);
  const newUser = await pool.query(
    "INSERT INTO Users(Name, Email, Password) VALUES($1, $2, $3) RETURNING (UserID, Name, Email, CreatedAt, UpdatedAt)",
    [user.Name, user.Email, hashedPassword],
  );

  return newUser.rows?.[0] ?? null;
}

export async function authenticateUser(user: AuthUser) {
  const userMatch = await pool.query("SELECT * FROM Users WHERE Email = $1", [
    user.Email,
  ]);
  if (!userMatch.rows) return null;

  const matchedUser = userMatch.rows[0];
  console.log("Matched User:", matchedUser);

  const isPasswordMatch = bcrypt.compareSync(
    user.Password,
    matchedUser.password,
  );

  delete matchedUser.password;
  if (isPasswordMatch) return matchedUser;
  return null;
}

export async function getUserById(id: string) {
  const user = await pool.query(
    "SELECT UserID, Name, Email FROM Users WHERE UserID = $1",
    [id],
  );
  return user.rows[0] ?? null;
}

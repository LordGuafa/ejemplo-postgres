import User from "../model/user";
import { pool } from "../config/config";

export type UserPublic = Omit<User, "password">;
export type CreateUserInput = Omit<User, "id">;

export const createUser = async (
  user: CreateUserInput,
): Promise<UserPublic> => {
  const { username, email, password, age, gender } = user;

  const query = `
    INSERT INTO users (username, email, password, age, gender)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, username, email, age, gender
  `;

  const values = [username, email, password, age, gender ?? "Not specified"];
  const result = await pool.query<UserPublic>(query, values);

  const createdUser = result.rows[0];
  if (!createdUser) {
    throw new Error("No se pudo crear el usuario");
  }

  return createdUser;
};

export const getUsers = async (): Promise<UserPublic[]> => {
  const result = await pool.query<UserPublic>(
    "SELECT id, username, email, age, gender FROM users ORDER BY id ASC",
  );

  return result.rows;
};

export const getUserById = async (id: number): Promise<UserPublic | null> => {
  const result = await pool.query<UserPublic>(
    "SELECT id, username, email, age, gender FROM users WHERE id = $1",
    [id],
  );

  return result.rows[0] ?? null;
};

export const updateUser = async (
  id: number,
  user: CreateUserInput,
): Promise<UserPublic | null> => {
  const { username, email, password, age, gender } = user;

  const query = `
    UPDATE users
    SET username = $1, email = $2, password = $3, age = $4, gender = $5
    WHERE id = $6
    RETURNING id, username, email, age, gender
  `;

  const values = [
    username,
    email,
    password,
    age,
    gender ?? "Not specified",
    id,
  ];
  const result = await pool.query<UserPublic>(query, values);

  return result.rows[0] ?? null;
};

export const deleteUser = async (id: number): Promise<UserPublic | null> => {
  const result = await pool.query<UserPublic>(
    "DELETE FROM users WHERE id = $1 RETURNING id, username, email, age, gender",
    [id],
  );

  return result.rows[0] ?? null;
};

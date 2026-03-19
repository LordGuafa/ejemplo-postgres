import { Response } from "express";

type PgError = Error & { code?: string };

export const sendDbError = (
  res: Response,
  defaultMessage: string,
  error: unknown,
): void => {
  const pgError = error as PgError;

  if (pgError.code === "23505") {
    res
      .status(409)
      .json({ message: "Ya existe un usuario con ese username o email" });
    return;
  }

  res.status(500).json({ message: defaultMessage });
};

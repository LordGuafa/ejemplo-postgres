import User from "../model/user";

export type CreateUserBody = Omit<User, "id">;
export type ValidationResult = { valid: boolean; message?: string };

const allowedUserFields = ["username", "email", "password", "age", "gender"];
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hasUnexpectedFields = (payload: Record<string, unknown>): boolean => {
  return Object.keys(payload).some((key) => !allowedUserFields.includes(key));
};

export const parseUserId = (id: string): number | null => {
  const parsedId = Number(id);
  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    return null;
  }

  return parsedId;
};

export const validateUserBody = (body: unknown): ValidationResult => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { valid: false, message: "El body debe ser un objeto JSON válido" };
  }

  const payload = body as Record<string, unknown>;

  if (hasUnexpectedFields(payload)) {
    return { valid: false, message: "El body contiene campos no permitidos" };
  }

  const username = payload.username;
  const email = payload.email;
  const password = payload.password;
  const age = payload.age;
  const gender = payload.gender;

  if (
    typeof username !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof age !== "number"
  ) {
    return {
      valid: false,
      message:
        "username, email, password y age son obligatorios y deben tener tipo válido",
    };
  }

  if (!username.trim() || username.length > 255) {
    return {
      valid: false,
      message: "username es obligatorio y debe tener máximo 255 caracteres",
    };
  }

  if (!emailRegex.test(email) || email.length > 255) {
    return { valid: false, message: "email inválido o demasiado largo" };
  }

  if (password.length < 8 || password.length > 255) {
    return {
      valid: false,
      message: "password debe tener entre 8 y 255 caracteres",
    };
  }

  if (!Number.isInteger(age) || age < 0 || age > 150) {
    return { valid: false, message: "age debe ser un entero entre 0 y 150" };
  }

  if (
    gender !== undefined &&
    (typeof gender !== "string" || gender.length > 50)
  ) {
    return {
      valid: false,
      message: "gender debe ser string y tener máximo 50 caracteres",
    };
  }

  return { valid: true };
};

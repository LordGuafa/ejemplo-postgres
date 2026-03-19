import { Request, Response } from "express";
import { sendDbError } from "../utils/db-error";
import {
  CreateUserBody,
  parseUserId,
  validateUserBody,
} from "../validators/user.validation";
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from "../repositories/user.repository";

const Users = {
  async create(
    req: Request<{}, {}, CreateUserBody>,
    res: Response,
  ): Promise<void> {
    try {
      const validation = validateUserBody(req.body);
      if (!validation.valid) {
        res.status(400).json({ message: validation.message });
        return;
      }

      const { username, email, password, age, gender } = req.body;
      const payload: CreateUserBody = {
        username,
        email,
        password,
        age,
        ...(gender !== undefined ? { gender } : {}),
      };

      const user = await createUser(payload);

      res.status(201).json(user);
    } catch (error) {
      sendDbError(res, "No se pudo crear el usuario", error);
    }
  },

  async getAll(_req: Request, res: Response): Promise<void> {
    try {
      const users = await getUsers();
      res.status(200).json(users);
    } catch (error) {
      sendDbError(res, "No se pudieron obtener los usuarios", error);
    }
  },

  async getById(req: Request<{ id: string }>, res: Response): Promise<void> {
    try {
      const userId = parseUserId(req.params.id);

      if (userId === null) {
        res.status(400).json({ message: "El id debe ser un entero positivo" });
        return;
      }

      const user = await getUserById(userId);

      if (!user) {
        res.status(404).json({ message: "Usuario no encontrado" });
        return;
      }

      res.status(200).json(user);
    } catch (error) {
      sendDbError(res, "No se pudo obtener el usuario", error);
    }
  },

  async update(
    req: Request<{ id: string }, {}, CreateUserBody>,
    res: Response,
  ): Promise<void> {
    try {
      const userId = parseUserId(req.params.id);
      const validation = validateUserBody(req.body);

      if (userId === null) {
        res.status(400).json({ message: "El id debe ser un entero positivo" });
        return;
      }

      if (!validation.valid) {
        res.status(400).json({ message: validation.message });
        return;
      }

      const { username, email, password, age, gender } = req.body;

      const payload: CreateUserBody = {
        username,
        email,
        password,
        age,
        ...(gender !== undefined ? { gender } : {}),
      };

      const user = await updateUser(userId, payload);

      if (!user) {
        res.status(404).json({ message: "Usuario no encontrado" });
        return;
      }

      res.status(200).json(user);
    } catch (error) {
      sendDbError(res, "No se pudo actualizar el usuario", error);
    }
  },

  async remove(req: Request<{ id: string }>, res: Response): Promise<void> {
    try {
      const userId = parseUserId(req.params.id);

      if (userId === null) {
        res.status(400).json({ message: "El id debe ser un entero positivo" });
        return;
      }

      const user = await deleteUser(userId);

      if (!user) {
        res.status(404).json({ message: "Usuario no encontrado" });
        return;
      }

      res.status(200).json({ message: "Usuario eliminado", user });
    } catch (error) {
      sendDbError(res, "No se pudo eliminar el usuario", error);
    }
  },
};

export default Users;

import { userRepository } from '../repositories/user.repository.js';
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";


class UserService {
  async create(data) {
    const hashedPassword = await bcrypt.hash(data.contraseña, 10);
    return User.create({ ...data, contraseña: hashedPassword });
  }

  async findAll() {
    return await userRepository.findAll();
  }

  async findById(id) {
    return await userRepository.findById(id);
  }

  async update(id, data) {
    return await userRepository.update(id, data);
  }

  async delete(id) {
    return await userRepository.delete(id);
  }

  async login(correo, contraseña) {
    const user = await User.findOne({ where: { correo } });
    if (!user) throw new Error("Usuario no encontrado");

    const valid = await bcrypt.compare(contraseña, user.contraseña);
    if (!valid) throw new Error("Contraseña incorrecta");

    return user;
  }
}

export const userService = new UserService();

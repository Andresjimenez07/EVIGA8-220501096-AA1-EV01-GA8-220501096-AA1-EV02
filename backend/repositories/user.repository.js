import { User } from '../models/user.model.js';

class UserRepository {
  async create(data) {
    const { nombre, apellido, telefono, correo, contraseña } = data;

    if (!nombre || !apellido || !telefono || !correo || !contraseña) {
      throw new Error("Todos los campos son obligatorios");
    }

    return await User.create({
      nombre,
      apellido,
      telefono,
      correo,
      contraseña, // ⚠️ aquí luego lo encriptamos con bcrypt
    });
  }

  async findAll() {
    return await User.findAll();
  }

  async findById(id) {
    return await User.findByPk(id);
  }

  async update(id, data) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.update(data);
    return user;
  }

  async delete(id) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.destroy();
    return user;
  }
}

export const userRepository = new UserRepository();

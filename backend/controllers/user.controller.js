import { userService } from '../services/user.service.js';

class UserController {
  async create(req, res) {
    try {
      const user = await userService.create(req.body);
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async findAll(req, res) {
    const users = await userService.findAll();
    res.json(users);
  }

  async findById(req, res) {
    const user = await userService.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  }

  async update(req, res) {
    const user = await userService.update(req.params.id, req.body);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  }

  async delete(req, res) {
    const user = await userService.delete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  }

  async login(req, res) {
    try {
      const { correo, contraseña } = req.body;
      const user = await userService.login(correo, contraseña);
      res.json({ message: "Login exitoso", user });
    } catch (err) {
      res.status(401).json({ error: err.message });
    }
  }
}

export const userController = new UserController();

import { userService } from '../services/userService.js';

export const userController = {
  async createUser(req, res) {
    try {
      const user = await userService.createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getUsers(req, res) {
    try {
      const filters = {
        name: req.query.name,
        email: req.query.email,
        address: req.query.address,
        role: req.query.role,
      };
      const users = await userService.getUsers(filters);
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getUserById(req, res) {
    try {
      const user = await userService.getUserById(parseInt(req.params.id));
      res.json(user);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  },
};

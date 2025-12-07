import { adminService } from '../services/adminService.js';

export const adminController = {
  async getAllRatings(req, res) {
    try {
      const ratings = await adminService.getAllRatings();
      res.json(ratings);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};

import { dashboardService } from '../services/dashboardService.js';

export const dashboardController = {
  async getAdminStats(req, res) {
    try {
      const stats = await dashboardService.getAdminStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};

import { storeService } from '../services/storeService.js';

export const storeController = {
  async createStore(req, res) {
    try {
      const store = await storeService.createStore(req.body);
      res.status(201).json(store);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getStores(req, res) {
    try {
      const filters = {
        name: req.query.name,
        address: req.query.address,
      };
      const userId = req.user?.role === 'NORMAL_USER' ? req.user.id : null;
      const stores = await storeService.getStores(filters, userId);
      res.json(stores);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getStoreById(req, res) {
    try {
      const store = await storeService.getStoreById(parseInt(req.params.id));
      res.json(store);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  },
};

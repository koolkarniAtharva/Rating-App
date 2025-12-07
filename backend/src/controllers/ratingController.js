import { ratingService } from '../services/ratingService.js';

export const ratingController = {
  async submitRating(req, res) {
    try {
      const rating = await ratingService.submitRating(
        req.user.id,
        parseInt(req.params.storeId),
        req.body.value
      );
      res.status(201).json(rating);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async updateRating(req, res) {
    try {
      const rating = await ratingService.updateRating(
        req.user.id,
        parseInt(req.params.storeId),
        req.body.value
      );
      res.json(rating);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getStoreRatings(req, res) {
    try {
      const ratings = await ratingService.getStoreRatings(parseInt(req.params.storeId));
      res.json(ratings);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getMyStoreRatings(req, res) {
    try {
      const ratings = await ratingService.getMyStoreRatings(req.user.id);
      res.json(ratings);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  },
};

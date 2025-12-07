import { db } from '../db/index.js';
import { users, stores, ratings } from '../db/schema.js';
import { sql } from 'drizzle-orm';

export const dashboardService = {
  async getAdminStats() {
    // Count users
    const allUsers = await db.select().from(users);
    const allStores = await db.select().from(stores);
    const allRatings = await db.select().from(ratings);
    
    return {
      totalUsers: allUsers.length,
      totalStores: allStores.length,
      totalRatings: allRatings.length,
    };
  },
};

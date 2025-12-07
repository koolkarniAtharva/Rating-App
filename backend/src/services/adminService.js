import { db } from '../db/index.js';
import { ratings, users, stores } from '../db/schema.js';
import { eq } from 'drizzle-orm';

export const adminService = {
  async getAllRatings() {
    const allRatings = await db.select({
      ratingId: ratings.id,
      ratingValue: ratings.value,
      createdAt: ratings.createdAt,
      userId: users.id,
      userName: users.name,
      userEmail: users.email,
      storeId: stores.id,
      storeName: stores.name,
    })
    .from(ratings)
    .innerJoin(users, eq(ratings.userId, users.id))
    .innerJoin(stores, eq(ratings.storeId, stores.id));
    
    return allRatings;
  },
};

import { db } from '../db/index.js';
import { ratings, stores, users } from '../db/schema.js';
import { eq, and, sql } from 'drizzle-orm';

export const ratingService = {
  async submitRating(userId, storeId, value) {
    // Check if store exists
    const [store] = await db.select().from(stores).where(eq(stores.id, storeId));
    if (!store) {
      throw new Error('Store not found');
    }
    
    // Check if user already rated this store
    const existingRating = await db.select()
      .from(ratings)
      .where(and(eq(ratings.userId, userId), eq(ratings.storeId, storeId)));
    
    if (existingRating.length > 0) {
      throw new Error('You have already rated this store. Use update endpoint instead.');
    }
    
    const [newRating] = await db.insert(ratings).values({
      userId,
      storeId,
      value,
    }).returning();
    
    return newRating;
  },

  async updateRating(userId, storeId, value) {
    const [existingRating] = await db.select()
      .from(ratings)
      .where(and(eq(ratings.userId, userId), eq(ratings.storeId, storeId)));
    
    if (!existingRating) {
      throw new Error('Rating not found. Use submit endpoint instead.');
    }
    
    const [updatedRating] = await db.update(ratings)
      .set({ value, updatedAt: new Date() })
      .where(and(eq(ratings.userId, userId), eq(ratings.storeId, storeId)))
      .returning();
    
    return updatedRating;
  },

  async getStoreRatings(storeId) {
    const storeRatings = await db.select({
      id: ratings.id,
      value: ratings.value,
      createdAt: ratings.createdAt,
      userId: users.id,
      userName: users.name,
      userEmail: users.email,
    })
    .from(ratings)
    .innerJoin(users, eq(ratings.userId, users.id))
    .where(eq(ratings.storeId, storeId));
    
    const [avgRating] = await db.execute(sql`
      SELECT COALESCE(AVG(value), 0) as average 
      FROM ratings 
      WHERE store_id = ${storeId}
    `);
    
    return {
      ratings: storeRatings,
      average: Number(avgRating.average).toFixed(2),
    };
  },

  async getMyStoreRatings(ownerId) {
    // Get the store owned by this user
    const [store] = await db.select().from(stores).where(eq(stores.ownerId, ownerId));
    
    if (!store) {
      throw new Error('Store not found');
    }
    
    return this.getStoreRatings(store.id);
  },
};

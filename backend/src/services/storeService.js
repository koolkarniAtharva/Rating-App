import { db } from '../db/index.js';
import { stores, users, ratings } from '../db/schema.js';
import { eq, or, ilike, sql } from 'drizzle-orm';

export const storeService = {
  async createStore(storeData) {
    const { name, email, address, ownerId } = storeData;
    
    // Check if user exists and is a store owner
    const [owner] = await db.select().from(users).where(eq(users.id, ownerId));
    if (!owner) {
      throw new Error('Owner not found');
    }
    if (owner.role !== 'STORE_OWNER') {
      throw new Error('User must have STORE_OWNER role');
    }
    
    // Check if owner already has a store
    const existingStore = await db.select().from(stores).where(eq(stores.ownerId, ownerId));
    if (existingStore.length > 0) {
      throw new Error('Store owner already has a store');
    }
    
    const [newStore] = await db.insert(stores).values({
      name,
      email,
      address,
      ownerId,
    }).returning();
    
    return newStore;
  },

  async getStores(filters = {}, userId = null) {
    const { name, address } = filters;
    
    const conditions = [];
    if (name) conditions.push(ilike(stores.name, `%${name}%`));
    if (address) conditions.push(ilike(stores.address, `%${address}%`));
    
    let query = db.select({
      id: stores.id,
      name: stores.name,
      email: stores.email,
      address: stores.address,
      ownerId: stores.ownerId,
    }).from(stores);
    
    if (conditions.length > 0) {
      query = query.where(or(...conditions));
    }
    
    const storeList = await query;
    
    // Get ratings for each store (simplified)
    const storesWithRatings = await Promise.all(storeList.map(async (store) => {
      // Get all ratings for this store
      const storeRatings = await db.select().from(ratings).where(eq(ratings.storeId, store.id));
      
      const totalRatings = storeRatings.length;
      const avgRating = totalRatings > 0 
        ? (storeRatings.reduce((sum, r) => sum + r.value, 0) / totalRatings)
        : 0;
      
      let userRating = null;
      if (userId) {
        const userRatingData = storeRatings.find(r => r.userId === userId);
        userRating = userRatingData?.value || null;
      }
      
      return {
        ...store,
        rating: avgRating.toFixed(2),
        totalRatings,
        userRating,
      };
    }));
    
    return storesWithRatings;
  },

  async getStoreById(storeId) {
    const [store] = await db.select().from(stores).where(eq(stores.id, storeId));
    
    if (!store) {
      throw new Error('Store not found');
    }
    
    const [avgRating] = await db.execute(sql`
      SELECT COALESCE(AVG(value), 0) as average, COUNT(*) as count
      FROM ratings 
      WHERE store_id = ${storeId}
    `);
    
    return {
      ...store,
      rating: Number(avgRating.average).toFixed(2),
      totalRatings: Number(avgRating.count),
    };
  },
};

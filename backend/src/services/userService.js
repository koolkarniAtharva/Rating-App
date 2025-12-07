import bcrypt from 'bcryptjs';
import { db } from '../db/index.js';
import { users, stores } from '../db/schema.js';
import { eq, or, ilike, sql } from 'drizzle-orm';

export const userService = {
  async createUser(userData) {
    const { name, email, password, address, role } = userData;
    
    const existingUser = await db.select().from(users).where(eq(users.email, email));
    if (existingUser.length > 0) {
      throw new Error('Email already registered');
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [newUser] = await db.insert(users).values({
      name,
      email,
      password: hashedPassword,
      address,
      role,
    }).returning();
    
    // Remove password from response
    delete newUser.password;
    return newUser;
  },

  async getUsers(filters = {}) {
    const { name, email, address, role } = filters;
    
    let query = db.select({
      id: users.id,
      name: users.name,
      email: users.email,
      address: users.address,
      role: users.role,
      createdAt: users.createdAt,
      storeId: stores.id,
      storeName: stores.name,
    })
    .from(users)
    .leftJoin(stores, eq(users.id, stores.ownerId));
    
    const conditions = [];
    if (name) conditions.push(ilike(users.name, `%${name}%`));
    if (email) conditions.push(ilike(users.email, `%${email}%`));
    if (address) conditions.push(ilike(users.address, `%${address}%`));
    if (role) conditions.push(eq(users.role, role));
    
    if (conditions.length > 0) {
      query = query.where(or(...conditions));
    }
    
    const result = await query;
    
    // Calculate ratings for store owners
    const usersWithRatings = await Promise.all(result.map(async (user) => {
      if (user.storeId) {
        // Get all ratings for this store
        const storeRatings = await db.select().from(ratings).where(eq(ratings.storeId, user.storeId));
        const totalRatings = storeRatings.length;
        const avgRating = totalRatings > 0 
          ? (storeRatings.reduce((sum, r) => sum + r.value, 0) / totalRatings)
          : 0;
        
        return {
          ...user,
          rating: avgRating.toFixed(2),
        };
      }
      return user;
    }));
    
    return usersWithRatings;
  },

  async getUserById(userId) {
    const [user] = await db.select({
      id: users.id,
      name: users.name,
      email: users.email,
      address: users.address,
      role: users.role,
      storeId: stores.id,
      storeName: stores.name,
    })
    .from(users)
    .leftJoin(stores, eq(users.id, stores.ownerId))
    .where(eq(users.id, userId));
    
    if (!user) {
      throw new Error('User not found');
    }
    
    if (user.storeId) {
      const [avgRating] = await db.execute(sql`
        SELECT COALESCE(AVG(value), 0) as average 
        FROM ratings 
        WHERE store_id = ${user.storeId}
      `);
      user.rating = Number(avgRating.average).toFixed(2);
    }
    
    return user;
  },
};

import { db } from "./db";
import { platforms, campaigns, ads, analytics, type Platform, type Campaign, type Ad, type Analytics, type InsertPlatform, type InsertCampaign, type InsertAd } from "@shared/schema";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Platforms
  getPlatforms(): Promise<Platform[]>;
  createPlatform(platform: InsertPlatform): Promise<Platform>;
  
  // Campaigns
  getCampaigns(): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined>;
  deleteCampaign(id: string): Promise<void>;
  
  // Ads
  getAds(): Promise<Ad[]>;
  getAdsByCampaign(campaignId: string): Promise<Ad[]>;
  getAd(id: string): Promise<Ad | undefined>;
  createAd(ad: InsertAd): Promise<Ad>;
  updateAd(id: string, ad: Partial<InsertAd>): Promise<Ad | undefined>;
  deleteAd(id: string): Promise<void>;
  
  // Analytics
  getAnalyticsByAd(adId: string): Promise<Analytics[]>;
  getDashboardStats(): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // Platforms
  async getPlatforms(): Promise<Platform[]> {
    console.log("[storage] getPlatforms");
    return await db.select().from(platforms).orderBy(platforms.name);
  }

  async createPlatform(insertPlatform: InsertPlatform): Promise<Platform> {
    console.log("[storage] createPlatform", insertPlatform);
    const [platform] = await db.insert(platforms).values(insertPlatform).returning();
    return platform;
  }

  // Campaigns
  async getCampaigns(): Promise<Campaign[]> {
    console.log("[storage] getCampaigns");
    return await db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    console.log("[storage] getCampaign", id);
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign;
  }

  async createCampaign(insertCampaign: InsertCampaign): Promise<Campaign> {
    console.log("[storage] createCampaign", insertCampaign);
    const [campaign] = await db.insert(campaigns).values(insertCampaign).returning();
    return campaign;
  }

  async updateCampaign(id: string, updateData: Partial<InsertCampaign>): Promise<Campaign | undefined> {
    console.log("[storage] updateCampaign", id, updateData);
    const [campaign] = await db
      .update(campaigns)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(campaigns.id, id))
      .returning();
    return campaign;
  }

  async deleteCampaign(id: string): Promise<void> {
    console.log("[storage] deleteCampaign", id);
    await db.delete(campaigns).where(eq(campaigns.id, id));
  }

  // Ads
  async getAds(): Promise<Ad[]> {
    console.log("[storage] getAds");
    return await db.select().from(ads).orderBy(desc(ads.createdAt));
  }

  async getAdsByCampaign(campaignId: string): Promise<Ad[]> {
    console.log("[storage] getAdsByCampaign", campaignId);
    return await db.select().from(ads).where(eq(ads.campaignId, campaignId));
  }

  async getAd(id: string): Promise<Ad | undefined> {
    console.log("[storage] getAd", id);
    const [ad] = await db.select().from(ads).where(eq(ads.id, id));
    return ad;
  }

  async createAd(insertAd: InsertAd): Promise<Ad> {
    console.log("[storage] createAd", insertAd);
    const [ad] = await db.insert(ads).values(insertAd).returning();
    return ad;
  }

  async updateAd(id: string, updateData: Partial<InsertAd>): Promise<Ad | undefined> {
    console.log("[storage] updateAd", id, updateData);
    const [ad] = await db
      .update(ads)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(ads.id, id))
      .returning();
    return ad;
  }

  async deleteAd(id: string): Promise<void> {
    console.log("[storage] deleteAd", id);
    await db.delete(ads).where(eq(ads.id, id));
  }

  // Analytics
  async getAnalyticsByAd(adId: string): Promise<Analytics[]> {
    console.log("[storage] getAnalyticsByAd", adId);
    return await db.select().from(analytics).where(eq(analytics.adId, adId));
  }

  async getDashboardStats(): Promise<any> {
    console.log("[storage] getDashboardStats");
    
    const totalCampaigns = await db.select({ count: sql<number>`count(*)` }).from(campaigns);
    const totalAds = await db.select({ count: sql<number>`count(*)` }).from(ads);
    const activeAds = await db.select({ count: sql<number>`count(*)` }).from(ads).where(eq(ads.status, "active"));
    
    const budgetStats = await db
      .select({
        totalBudget: sql<number>`COALESCE(SUM(CAST(budget AS DECIMAL)), 0)`,
        totalSpent: sql<number>`COALESCE(SUM(CAST(spent AS DECIMAL)), 0)`,
      })
      .from(campaigns);

    const performanceStats = await db
      .select({
        totalImpressions: sql<number>`COALESCE(SUM(impressions), 0)`,
        totalClicks: sql<number>`COALESCE(SUM(clicks), 0)`,
        totalConversions: sql<number>`COALESCE(SUM(conversions), 0)`,
        totalSpend: sql<number>`COALESCE(SUM(CAST(spend AS DECIMAL)), 0)`,
      })
      .from(ads);

    return {
      campaigns: {
        total: Number(totalCampaigns[0]?.count || 0),
      },
      ads: {
        total: Number(totalAds[0]?.count || 0),
        active: Number(activeAds[0]?.count || 0),
      },
      budget: {
        total: Number(budgetStats[0]?.totalBudget || 0),
        spent: Number(budgetStats[0]?.totalSpent || 0),
      },
      performance: {
        impressions: Number(performanceStats[0]?.totalImpressions || 0),
        clicks: Number(performanceStats[0]?.totalClicks || 0),
        conversions: Number(performanceStats[0]?.totalConversions || 0),
        spend: Number(performanceStats[0]?.totalSpend || 0),
      },
    };
  }
}

export const storage = new DatabaseStorage();
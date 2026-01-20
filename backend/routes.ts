import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCampaignSchema, insertAdSchema, insertPlatformSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard stats
  app.get("/api/stats", async (req, res) => {
    try {
      console.log("[routes] GET /api/stats");
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("[routes] Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Platforms
  app.get("/api/platforms", async (req, res) => {
    try {
      console.log("[routes] GET /api/platforms");
      const platformsList = await storage.getPlatforms();
      res.json(platformsList);
    } catch (error) {
      console.error("[routes] Error fetching platforms:", error);
      res.status(500).json({ message: "Failed to fetch platforms" });
    }
  });

  app.post("/api/platforms", async (req, res) => {
    try {
      console.log("[routes] POST /api/platforms", req.body);
      const validated = insertPlatformSchema.parse(req.body);
      const platform = await storage.createPlatform(validated);
      res.status(201).json(platform);
    } catch (error) {
      console.error("[routes] Error creating platform:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create platform" });
    }
  });

  // Campaigns
  app.get("/api/campaigns", async (req, res) => {
    try {
      console.log("[routes] GET /api/campaigns");
      const campaignsList = await storage.getCampaigns();
      res.json(campaignsList);
    } catch (error) {
      console.error("[routes] Error fetching campaigns:", error);
      res.status(500).json({ message: "Failed to fetch campaigns" });
    }
  });

  app.get("/api/campaigns/:id", async (req, res) => {
    try {
      console.log("[routes] GET /api/campaigns/:id", req.params.id);
      const campaign = await storage.getCampaign(req.params.id);
      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }
      res.json(campaign);
    } catch (error) {
      console.error("[routes] Error fetching campaign:", error);
      res.status(500).json({ message: "Failed to fetch campaign" });
    }
  });

  app.post("/api/campaigns", async (req, res) => {
    try {
      console.log("[routes] POST /api/campaigns", req.body);
      const transformed = {
        ...req.body,
        startDate: req.body.startDate ? new Date(req.body.startDate) : null,
        endDate: req.body.endDate ? new Date(req.body.endDate) : null,
      };
      const validated = insertCampaignSchema.parse(transformed);
      const campaign = await storage.createCampaign(validated);
      res.status(201).json(campaign);
    } catch (error) {
      console.error("[routes] Error creating campaign:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create campaign" });
    }
  });

  app.put("/api/campaigns/:id", async (req, res) => {
    try {
      console.log("[routes] PUT /api/campaigns/:id", req.params.id, req.body);
      const transformed = {
        ...req.body,
        startDate: req.body.startDate ? new Date(req.body.startDate) : undefined,
        endDate: req.body.endDate ? new Date(req.body.endDate) : undefined,
      };
      const campaign = await storage.updateCampaign(req.params.id, transformed);
      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }
      res.json(campaign);
    } catch (error) {
      console.error("[routes] Error updating campaign:", error);
      res.status(500).json({ message: "Failed to update campaign" });
    }
  });

  app.delete("/api/campaigns/:id", async (req, res) => {
    try {
      console.log("[routes] DELETE /api/campaigns/:id", req.params.id);
      await storage.deleteCampaign(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("[routes] Error deleting campaign:", error);
      res.status(500).json({ message: "Failed to delete campaign" });
    }
  });

  // Ads
  app.get("/api/ads", async (req, res) => {
    try {
      console.log("[routes] GET /api/ads");
      const adsList = await storage.getAds();
      res.json(adsList);
    } catch (error) {
      console.error("[routes] Error fetching ads:", error);
      res.status(500).json({ message: "Failed to fetch ads" });
    }
  });

  app.get("/api/ads/:id", async (req, res) => {
    try {
      console.log("[routes] GET /api/ads/:id", req.params.id);
      const ad = await storage.getAd(req.params.id);
      if (!ad) {
        return res.status(404).json({ message: "Ad not found" });
      }
      res.json(ad);
    } catch (error) {
      console.error("[routes] Error fetching ad:", error);
      res.status(500).json({ message: "Failed to fetch ad" });
    }
  });

  app.post("/api/ads", async (req, res) => {
    try {
      console.log("[routes] POST /api/ads", req.body);
      const validated = insertAdSchema.parse(req.body);
      const ad = await storage.createAd(validated);
      res.status(201).json(ad);
    } catch (error) {
      console.error("[routes] Error creating ad:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create ad" });
    }
  });

  app.put("/api/ads/:id", async (req, res) => {
    try {
      console.log("[routes] PUT /api/ads/:id", req.params.id, req.body);
      const ad = await storage.updateAd(req.params.id, req.body);
      if (!ad) {
        return res.status(404).json({ message: "Ad not found" });
      }
      res.json(ad);
    } catch (error) {
      console.error("[routes] Error updating ad:", error);
      res.status(500).json({ message: "Failed to update ad" });
    }
  });

  app.delete("/api/ads/:id", async (req, res) => {
    try {
      console.log("[routes] DELETE /api/ads/:id", req.params.id);
      await storage.deleteAd(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("[routes] Error deleting ad:", error);
      res.status(500).json({ message: "Failed to delete ad" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
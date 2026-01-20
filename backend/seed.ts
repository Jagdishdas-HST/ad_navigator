import "dotenv/config";
import { db } from "./db";
import { platforms, campaigns, ads } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create platforms
  const platformData = [
    { name: "Google Ads", icon: "google", isActive: true },
    { name: "Facebook Ads", icon: "facebook", isActive: true },
    { name: "Instagram Ads", icon: "instagram", isActive: true },
    { name: "LinkedIn Ads", icon: "linkedin", isActive: true },
    { name: "Twitter Ads", icon: "twitter", isActive: true },
  ];

  const createdPlatforms = await db
    .insert(platforms)
    .values(platformData)
    .onConflictDoNothing()
    .returning();
  console.log(`✅ Created ${createdPlatforms.length} platforms`);

  // Create campaigns
  const campaignData = [
    {
      name: "Summer Sale 2024",
      platformId: createdPlatforms[0]?.id,
      status: "active",
      budget: "5000.00",
      spent: "2350.50",
      objective: "Conversions",
      startDate: new Date("2024-06-01"),
      endDate: new Date("2024-08-31"),
    },
    {
      name: "Brand Awareness Q2",
      platformId: createdPlatforms[1]?.id,
      status: "active",
      budget: "3000.00",
      spent: "1200.00",
      objective: "Brand Awareness",
      startDate: new Date("2024-04-01"),
      endDate: new Date("2024-06-30"),
    },
    {
      name: "Product Launch",
      platformId: createdPlatforms[2]?.id,
      status: "paused",
      budget: "8000.00",
      spent: "4500.00",
      objective: "Traffic",
      startDate: new Date("2024-05-15"),
      endDate: new Date("2024-07-15"),
    },
    {
      name: "Holiday Campaign",
      platformId: createdPlatforms[0]?.id,
      status: "draft",
      budget: "10000.00",
      spent: "0.00",
      objective: "Sales",
      startDate: new Date("2024-11-01"),
      endDate: new Date("2024-12-31"),
    },
  ];

  const createdCampaigns = await db
    .insert(campaigns)
    .values(campaignData)
    .onConflictDoNothing()
    .returning();
  console.log(`✅ Created ${createdCampaigns.length} campaigns`);

  // Create ads
  const adData = [
    {
      campaignId: createdCampaigns[0]?.id,
      name: "Summer Sale - Main Banner",
      status: "active",
      adType: "display",
      headline: "Up to 50% Off Summer Collection",
      description: "Limited time offer on all summer items. Shop now and save big!",
      ctaText: "Shop Now",
      targetUrl: "https://example.com/summer-sale",
      impressions: 125000,
      clicks: 3500,
      conversions: 280,
      spend: "1200.00",
    },
    {
      campaignId: createdCampaigns[0]?.id,
      name: "Summer Sale - Video Ad",
      status: "active",
      adType: "video",
      headline: "Discover Summer Trends",
      description: "Watch our latest collection showcase",
      ctaText: "Watch Now",
      targetUrl: "https://example.com/summer-video",
      impressions: 85000,
      clicks: 2100,
      conversions: 150,
      spend: "850.50",
    },
    {
      campaignId: createdCampaigns[1]?.id,
      name: "Brand Story - Carousel",
      status: "active",
      adType: "carousel",
      headline: "Our Journey, Your Style",
      description: "Explore our brand story through stunning visuals",
      ctaText: "Learn More",
      targetUrl: "https://example.com/about",
      impressions: 95000,
      clicks: 1800,
      conversions: 95,
      spend: "650.00",
    },
    {
      campaignId: createdCampaigns[2]?.id,
      name: "New Product Teaser",
      status: "paused",
      adType: "image",
      headline: "Something Amazing is Coming",
      description: "Be the first to know about our latest innovation",
      ctaText: "Sign Up",
      targetUrl: "https://example.com/signup",
      impressions: 150000,
      clicks: 4200,
      conversions: 520,
      spend: "2100.00",
    },
  ];

  const createdAds = await db
    .insert(ads)
    .values(adData)
    .onConflictDoNothing()
    .returning();
  console.log(`✅ Created ${createdAds.length} ads`);

  console.log("🎉 Seeding completed successfully!");
}

seed().catch(console.error);
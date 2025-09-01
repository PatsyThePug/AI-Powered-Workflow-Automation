import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistEntrySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Waitlist signup endpoint
  app.post("/api/waitlist", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertWaitlistEntrySchema.parse(req.body);
      
      // Check if email already exists
      const existingEntry = await storage.getWaitlistEntryByEmail(validatedData.email);
      if (existingEntry) {
        return res.status(400).json({ 
          message: "This email is already on our waitlist!" 
        });
      }

      // Create new waitlist entry
      const entry = await storage.createWaitlistEntry(validatedData);
      
      res.status(201).json({ 
        message: "Successfully joined the waitlist!",
        entry: {
          id: entry.id,
          fullName: entry.fullName,
          email: entry.email
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid input data",
          errors: error.errors 
        });
      }
      
      console.error("Error creating waitlist entry:", error);
      res.status(500).json({ 
        message: "Internal server error. Please try again later." 
      });
    }
  });

  // Get waitlist stats endpoint
  app.get("/api/waitlist/stats", async (req, res) => {
    try {
      const entries = await storage.getAllWaitlistEntries();
      res.json({ count: entries.length });
    } catch (error) {
      console.error("Error fetching waitlist stats:", error);
      res.status(500).json({ 
        message: "Unable to fetch waitlist statistics" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

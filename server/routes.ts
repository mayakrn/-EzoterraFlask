import type { Express } from "express";
import { createServer, type Server } from "http";
import { createProxyMiddleware } from 'http-proxy-middleware';
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Handle profile endpoints locally with database
  app.post('/api/profile/set-birthdate', async (req, res) => {
    try {
      const { user_id, birthdate } = req.body;
      
      if (!user_id || !birthdate) {
        return res.status(400).json({ error: "user_id and birthdate are required" });
      }

      const user = await storage.updateUserBirthdate(user_id, birthdate);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json({ status: "ok" });
    } catch (error) {
      console.error('Profile birthdate update error:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Proxy all other /api requests to the Flask backend running on port 8000
  app.use('/api', createProxyMiddleware({
    target: 'http://localhost:8000',
    changeOrigin: true,
    pathRewrite: {
      '^/api': '', // Remove /api prefix when forwarding to Flask
    },
  }));

  const httpServer = createServer(app);
  return httpServer;
}

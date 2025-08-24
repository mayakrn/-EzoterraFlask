import type { Express } from "express";
import { createServer, type Server } from "http";
import { createProxyMiddleware } from 'http-proxy-middleware';

export async function registerRoutes(app: Express): Promise<Server> {
  // Proxy all /api requests to the Flask backend running on port 8000
  app.use('/api', createProxyMiddleware({
    target: 'http://localhost:8000',
    changeOrigin: true,
    pathRewrite: {
      '^/api': '', // Remove /api prefix when forwarding to Flask
    },
    onError: (err, req, res) => {
      console.error('Proxy error:', err);
      res.status(500).json({ 
        error: 'Backend service unavailable',
        message: 'Please ensure the Flask backend is running on port 8000'
      });
    },
    onProxyReq: (proxyReq, req, res) => {
      // Log proxy requests for debugging
      console.log(`Proxying ${req.method} ${req.url} -> http://localhost:8000${proxyReq.path}`);
    }
  }));

  const httpServer = createServer(app);
  return httpServer;
}

import express from "express";

export function createServer() {
  const app = express();

  app.use(express.json());

  // Route de base pour vérifier que le serveur fonctionne
  app.get("/", (req, res) => {
    res.json({ message: "API is running" });
  });

  // Route de santé
  app.get("/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Route pour récupérer une feature
  app.get("/feature/:code", (req, res) => {
    const { code } = req.params;
    res.json({ code, enabled: true });
  });

  return app;
}

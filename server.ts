import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Ma'mun Academy API is running" });
  });

  app.get("/api/courses", (req, res) => {
    res.json([
      { id: 1, title: "IT kurslari", price: "500,000 so'm" },
      { id: 2, title: "Ingliz tili", price: "400,000 so'm" },
      { id: 3, title: "Koreys tili", price: "450,000 so'm" },
      { id: 4, title: "Matematika", price: "350,000 so'm" },
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

import cors from "cors";
import express from "express";

export function createApp() {
  const app = express();
  const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";

  app.use(cors({ origin: webOrigin }));
  app.use(express.json());

  app.get("/api/health", (_request, response) => {
    response.status(200).json({
      service: "jobmatch-api",
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });

  return app;
}

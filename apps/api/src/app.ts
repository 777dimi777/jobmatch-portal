import cors from "cors";
import express from "express";
import { connectToNeo4j } from "./Config/Neo4jConnection.js";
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
    app.get("/api/health/neo4j", async (_request, response) => {
    try {
      await connectToNeo4j();

      response.status(200).json({
        service: "neo4j",
        status: "ok",
      });
    } catch (error) {
      console.error("Neo4j provera nije uspela:", error);

      response.status(503).json({
        service: "neo4j",
        status: "unavailable",
      });
    }
  });

  return app;
}

import { healthRoute } from "./health.js";
import { statusRoute } from "./status.js";

export function registerRoutes(app) {
  app.get("/health", healthRoute);
  app.get("/status", statusRoute);
}

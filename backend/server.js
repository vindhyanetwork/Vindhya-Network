import express from "express";
import cors from "cors";
import helmet from "helmet";
import { registerRoutes } from "./routes/index.js";

const app = express();

app.use(helmet());

app.use(cors({
  origin: ["https://vindhyanetwork.github.io"]
}));

app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.json({
    app: "Vindhya Network Backend",
    status: "ready"
  });
});

registerRoutes(app);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

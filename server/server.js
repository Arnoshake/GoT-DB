import "dotenv/config";
import express from "express";
import cors from "cors";
import housesRouter from "./routes/houses.js";
import charactersRouter from "./routes/characters.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/houses", housesRouter);
app.use("/api/characters", charactersRouter);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "The ravens are flying." });
});

app.listen(PORT, () => {
  console.log(`⚔️  Server forged on port ${PORT}`);
});

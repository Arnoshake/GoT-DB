import { Router } from "express";
import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const raw = JSON.parse(readFileSync(join(__dirname, "../data/characters.json"), "utf-8"));

const MAJOR_HOUSES = [
  "Stark", "Lannister", "Greyjoy", "Baratheon",
  "Targaryen", "Tyrell", "Arryn", "Martell",
];

const houses = MAJOR_HOUSES.map(name => {
  const members = raw.characters.filter(c => {
    if (!c.houseName) return false;
    if (Array.isArray(c.houseName)) return c.houseName.includes(name);
    return c.houseName === name;
  });

  return {
    name,
    memberCount: members.length,
    members: members.map(c => c.characterName),
  };
});

const router = Router();

// GET /api/houses — list all major houses with their members
router.get("/", (_req, res) => {
  res.json(houses);
});

// GET /api/houses/:name — single house by name
router.get("/:name", (req, res) => {
  const house = houses.find(
    h => h.name.toLowerCase() === req.params.name.toLowerCase()
  );
  if (!house) {
    return res.status(404).json({ error: "House not found" });
  }
  res.json(house);
});

export default router;

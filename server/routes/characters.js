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

function belongsToMajorHouse(character) {
  if (!character.houseName) return false;
  if (Array.isArray(character.houseName)) {
    return character.houseName.some(h => MAJOR_HOUSES.includes(h));
  }
  return MAJOR_HOUSES.includes(character.houseName);
}

const characters = raw.characters.filter(belongsToMajorHouse);

const router = Router();

// GET /api/characters — list all major-house characters
router.get("/", (_req, res) => {
  res.json(characters);
});

// GET /api/characters/:name — single character by name
router.get("/:name", (req, res) => {
  const name = decodeURIComponent(req.params.name);
  const character = characters.find(
    c => c.characterName.toLowerCase() === name.toLowerCase()
  );
  if (!character) {
    return res.status(404).json({ error: "Character not found" });
  }
  res.json(character);
});

// GET /api/characters/house/:house — all characters from a specific house
router.get("/house/:house", (_req, res) => {
  const house = _req.params.house;
  const result = characters.filter(c => {
    if (Array.isArray(c.houseName)) return c.houseName.includes(house);
    return c.houseName === house;
  });
  res.json(result);
});

export default router;

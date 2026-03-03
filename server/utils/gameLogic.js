import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { isPlayable, findRelatedCharacters } from "./characterLogic.js";

// ─── Load & filter characters ────────────────────────────────────────────────

const __dirname = dirname(fileURLToPath(import.meta.url));
const raw = JSON.parse(readFileSync(join(__dirname, "../data/characters.json"), "utf-8"));

const MAJOR_HOUSES = [
  "Stark", "Lannister", "Greyjoy", "Baratheon",
  "Targaryen", "Tyrell", "Arryn", "Martell",
];

const allCharacters = raw.characters.filter(c => {
  if (!c.houseName) return false;
  const houses = Array.isArray(c.houseName) ? c.houseName : [c.houseName];
  return houses.some(h => MAJOR_HOUSES.includes(h));
});

const playableCharacters = allCharacters.filter(isPlayable);

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Pick `count` random items from an array without duplicates.
 *
 * @param {any[]} array — source array
 * @param {number} count — how many to pick
 * @returns {any[]} randomly selected items
 */
function pickRandom(array, count) {
  // TODO: implement random selection
  // Hint: shuffle a copy of the array, then slice the first `count` items.
  // Make sure you don't mutate the original array.

  return [];
}

/**
 * Find a character object by name from the playable pool.
 *
 * @param {string} name — characterName to look up
 * @returns {Object|undefined} the character object, or undefined
 */
function findCharacterByName(name) {
  // TODO: implement lookup
  // Hint: playableCharacters.find(c => c.characterName === name)
  // Consider case-insensitive matching.

  return undefined;
}

// ─── Puzzle Generation ───────────────────────────────────────────────────────

/**
 * A Connections puzzle has 4 groups of 4 characters (16 total).
 * Each group shares a common connection (e.g., "Siblings of Eddard Stark").
 *
 * This function should build a full puzzle:
 *   1. Pick 4 distinct "connection themes" (e.g., a relation + a character)
 *   2. For each theme, pick 4 characters that fit
 *   3. Return the board (shuffled 16 characters) and the answer key
 *
 * @returns {{ board: string[], groups: Group[] }}
 *
 * Where Group is:
 *   { label: string, members: string[], difficulty: number }
 *   - label: describes the connection, e.g. "Children of Tywin Lannister"
 *   - members: the 4 character names in this group
 *   - difficulty: 1 (easiest) to 4 (hardest)
 */
export function generatePuzzle() {
  // TODO: implement puzzle generation
  //
  // Strategy ideas:
  //
  // OPTION A — Relationship-based groups
  //   Pick a character with 4+ entries in a relationship type.
  //   Example: Tywin has parentOf: [Cersei, Jaime, Tyrion, ...] → group!
  //   Use findRelatedCharacters(tywin, "parentOf") to get candidates.
  //
  // OPTION B — House-based groups
  //   Pick 4 characters from the same house as one group.
  //   Simpler but less interesting for the player.
  //
  // OPTION C — Mixed
  //   Some groups are relationship-based, some are house-based.
  //   Harder to generate but more fun to play.
  //
  // Steps:
  //   1. Find characters that have >= 4 entries in a single relation type
  //   2. Pick 4 of those as your group themes
  //   3. Collect the 4 members for each group
  //   4. Make sure no character appears in more than one group
  //   5. Shuffle all 16 names together for the board
  //   6. Assign difficulty (1–4) to each group

  return {
    board: [],
    groups: [],
  };
}

// ─── Game State ──────────────────────────────────────────────────────────────

/**
 * Create a fresh game state object.
 *
 * @returns {Object} new game state
 */
export function createGame() {
  // TODO: implement game creation
  //
  // Should return something like:
  // {
  //   id: <unique game id>,
  //   puzzle: generatePuzzle(),
  //   attemptsRemaining: 4,
  //   solvedGroups: [],
  //   status: "active",      // "active" | "won" | "lost"
  //   createdAt: Date.now(),
  // }

  return {};
}

/**
 * Process a player's guess. A guess is an array of 4 character names
 * that the player thinks belong to the same group.
 *
 * @param {Object} game — the current game state
 * @param {string[]} guess — array of 4 character names
 * @returns {{ correct: boolean, group?: Object, message: string }}
 */
export function checkGuess(game, guess) {
  // TODO: implement guess checking
  //
  // Steps:
  //   1. Validate: guess must be exactly 4 names
  //   2. Compare guess against each unsolved group in game.puzzle.groups
  //   3. If exact match → mark group as solved, return { correct: true, group }
  //   4. If 3 of 4 match → return { correct: false, message: "One away!" }
  //   5. Otherwise → decrement attemptsRemaining, return { correct: false }
  //   6. If all groups solved → set status to "won"
  //   7. If attemptsRemaining hits 0 → set status to "lost"

  return { correct: false, message: "Not implemented yet" };
}

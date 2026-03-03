/**
 * All relationship keys present in the characters dataset.
 * Use these as the `relationType` argument to findRelatedCharacters().
 *
 *   parents, siblings, marriedEngaged, parentOf,
 *   killed, killedBy, serves, servedBy,
 *   guardianOf, guardedBy, allies, abducted, abductedBy
 */

const RELATION_TYPES = [
  "parents", "siblings", "marriedEngaged", "parentOf",
  "killed", "killedBy", "serves", "servedBy",
  "guardianOf", "guardedBy", "allies", "abducted", "abductedBy",
];

/**
 * Checks whether a character has enough relationship data to be
 * used in the Connections game. A character is playable if they
 * have at least one entry in parents, siblings, marriedEngaged, or parentOf.
 *
 * @param {Object} character — a character object from characters.json
 * @returns {boolean} true if the character has at least one connection
 */
export const isPlayable = (character) => {
  const hasConnections =
    character.parents?.length > 0 ||
    character.siblings?.length > 0 ||
    character.marriedEngaged?.length > 0 ||
    character.parentOf?.length > 0;

  return !!hasConnections;
};

/**
 * Generic relationship accessor. Pass any relationship key from the
 * dataset and get back the corresponding array of character names.
 *
 * Valid relationType values:
 *   "parents" | "siblings" | "marriedEngaged" | "parentOf"
 *   "killed" | "killedBy" | "serves" | "servedBy"
 *   "guardianOf" | "guardedBy" | "allies" | "abducted" | "abductedBy"
 *
 * @param {Object} character  — a character object from characters.json
 * @param {string} relationType — the relationship key to look up
 * @returns {string[]} array of related character names, or empty array
 */
export const findRelatedCharacters = (character, relationType) => {
  if (!RELATION_TYPES.includes(relationType)) {
    return [];
  }
  if (!character[relationType]) {
    return [];
  }
  if (Array.isArray(character[relationType]) && character[relationType].length > 0) {
    return character[relationType];
  }

  return [];
};

/** Core tree node representing a character in the family tree */
export interface FamilyNode {
  id: string;
  name: string;
  aliases: string[];
  titles: string[];
  born: string;
  died: string;
  culture: string;
  gender: string;
  father: string | null;
  mother: string | null;
  spouse: string | null;
  children: string[];
  allegiances: string[];
  books: string[];
  playedBy: string[];
}

/** Shape expected by ReactFlow — maps a FamilyNode into a renderable node */
export interface TreeNode {
  id: string;
  type: "character";
  position: { x: number; y: number };
  data: FamilyNode;
}

/** ReactFlow edge connecting parent → child or spouse → spouse */
export interface TreeEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  animated?: boolean;
  style?: Record<string, string | number>;
  label?: string;
}

/** API response shape for a house from An API of Ice and Fire */
export interface House {
  url: string;
  name: string;
  region: string;
  coatOfArms: string;
  words: string;
  titles: string[];
  seats: string[];
  currentLord: string;
  heir: string;
  overlord: string;
  founded: string;
  founder: string;
  diedOut: string;
  ancestralWeapons: string[];
  cadetBranches: string[];
  swornMembers: string[];
}

/** API response shape for a character */
export interface Character {
  url: string;
  name: string;
  gender: string;
  culture: string;
  born: string;
  died: string;
  titles: string[];
  aliases: string[];
  father: string;
  mother: string;
  spouse: string;
  allegiances: string[];
  books: string[];
  povBooks: string[];
  tvSeries: string[];
  playedBy: string[];
}

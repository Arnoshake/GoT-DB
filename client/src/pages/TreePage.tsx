import { useState, useCallback } from "react";
import FamilyTree from "../components/FamilyTree";
import CharacterSidebar from "../components/CharacterSidebar";
import type { FamilyNode } from "../types";

export default function TreePage() {
  const [selected, setSelected] = useState<FamilyNode | null>(null);

  const handleNodeSelect = useCallback((character: FamilyNode) => {
    setSelected(character);
  }, []);

  const handleClose = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <div className="flex h-full">
      <div className="flex-1">
        <FamilyTree onNodeSelect={handleNodeSelect} />
      </div>
      <CharacterSidebar character={selected} onClose={handleClose} />
    </div>
  );
}

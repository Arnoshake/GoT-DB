import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { FamilyNode } from "../types";

function CharacterNode({ data, selected }: NodeProps & { data: FamilyNode }) {
  const isAlive = !data.died;

  return (
    <div
      className={`min-w-[160px] rounded-lg border-2 px-4 py-3 text-center shadow-lg transition-all ${
        selected
          ? "border-citadel-green bg-slate-800 shadow-citadel-green/20"
          : "border-slate-600 bg-slate-800/90 hover:border-parchment-dark"
      }`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!h-2 !w-2 !border-slate-600 !bg-parchment"
      />

      <div className="mb-1 flex items-center justify-center gap-1.5">
        <span
          className={`inline-block h-2 w-2 rounded-full ${
            isAlive ? "bg-citadel-green" : "bg-slate-500"
          }`}
        />
        <span className="font-serif text-sm font-semibold text-parchment">
          {data.name || "Unknown"}
        </span>
      </div>

      {data.titles.length > 0 && (
        <p className="truncate text-xs text-slate-400">{data.titles[0]}</p>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="!h-2 !w-2 !border-slate-600 !bg-parchment"
      />
    </div>
  );
}

export default memo(CharacterNode);

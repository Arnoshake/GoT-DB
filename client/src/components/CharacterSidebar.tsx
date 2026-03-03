import type { FamilyNode } from "../types";

interface Props {
  character: FamilyNode | null;
  onClose: () => void;
}

function DetailRow({ label, value }: { label: string; value: string | string[] }) {
  const display = Array.isArray(value) ? value.filter(Boolean).join(", ") : value;
  if (!display) return null;

  return (
    <div className="border-b border-slate-700/50 py-2.5">
      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-parchment-light">{display}</dd>
    </div>
  );
}

export default function CharacterSidebar({ character, onClose }: Props) {
  if (!character) return null;

  const isAlive = !character.died;

  return (
    <aside className="flex w-80 flex-col border-l border-slate-700 bg-slate-900">
      {/* Header */}
      <div className="flex items-start justify-between border-b border-slate-700 p-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full ${
                isAlive ? "bg-citadel-green" : "bg-slate-500"
              }`}
            />
            <h2 className="font-serif text-lg font-bold text-parchment">
              {character.name || "Unknown"}
            </h2>
          </div>
          {character.culture && (
            <p className="mt-1 text-xs text-slate-400">{character.culture}</p>
          )}
        </div>
        <button
          onClick={onClose}
          className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-parchment"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      {/* Details */}
      <dl className="flex-1 overflow-y-auto p-4">
        <DetailRow label="Titles" value={character.titles} />
        <DetailRow label="Aliases" value={character.aliases} />
        <DetailRow label="Born" value={character.born} />
        <DetailRow label="Died" value={character.died} />
        <DetailRow label="Gender" value={character.gender} />
        <DetailRow label="Played By" value={character.playedBy} />
        <DetailRow label="Allegiances" value={character.allegiances} />
        <DetailRow label="Books" value={character.books} />
      </dl>

      {/* Footer */}
      <div className="border-t border-slate-700 p-4">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isAlive
              ? "bg-citadel-green/10 text-citadel-green"
              : "bg-slate-700 text-slate-400"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isAlive ? "bg-citadel-green" : "bg-slate-500"
            }`}
          />
          {isAlive ? "Alive" : "Deceased"}
        </span>
      </div>
    </aside>
  );
}

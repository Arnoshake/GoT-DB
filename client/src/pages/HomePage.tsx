import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-slate-950 px-4">
      {/* Decorative top accent */}
      <div className="mb-8 h-px w-48 bg-gradient-to-r from-transparent via-parchment-dark to-transparent" />

      <h1 className="font-serif text-5xl font-bold tracking-tight text-parchment">
        GoT&nbsp;DB
      </h1>
      <p className="mt-3 max-w-md text-center font-serif text-lg text-slate-400">
        Explore the great houses and bloodlines of Westeros through an
        interactive family tree.
      </p>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Link
          to="/tree"
          className="group flex items-center gap-2 rounded-lg bg-citadel-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-citadel-green/20 transition-all hover:bg-citadel-green-dim hover:shadow-citadel-green/30"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 transition-transform group-hover:scale-110"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path
              fillRule="evenodd"
              d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
              clipRule="evenodd"
            />
          </svg>
          Explore Family Trees
        </Link>
      </div>

      {/* Decorative bottom accent */}
      <div className="mt-12 h-px w-48 bg-gradient-to-r from-transparent via-parchment-dark to-transparent" />

      <p className="mt-6 text-xs text-slate-600">
        Powered by{" "}
        <a
          href="https://anapioficeandfire.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-500 underline decoration-slate-600 transition-colors hover:text-parchment-dark"
        >
          An API of Ice and Fire
        </a>
      </p>
    </div>
  );
}

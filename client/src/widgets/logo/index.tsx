import { useState } from "react";
import { Link } from "react-router-dom";
import metadata from "@shared/config/page-metadata.json";
import { Laboratory } from "@shared/ui/Icons";

export const Logo = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="relative z-2 mx-3 my-4 flex shrink-0 items-center rounded-full border border-white/80 text-lg text-white hover:bg-white/10 sm:mx-6 xl:text-xl">
      <button
        type="button"
        aria-label={`${expanded ? "Скрыть" : "Показать"} название «${metadata.name}»`}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="grid size-9 cursor-pointer place-items-center rounded-full focus-visible:outline-2"
      >
        <Laboratory className="size-5 text-orange-200" />
      </button>
      <div
        inert={!expanded}
        className={`grid transition-[grid-template-columns] duration-700 ease-in-out motion-reduce:transition-none ${expanded ? "grid-cols-[1fr]" : "grid-cols-[0fr]"}`}
      >
        <div className="min-w-0 overflow-hidden">
          <Link
            to="/"
            title={`${metadata.name} — расшифровка анализов онлайн`}
            className="block w-max whitespace-nowrap py-1 pr-3 focus-visible:underline"
          >
            {metadata.name}
          </Link>
        </div>
      </div>
    </div>
  );
};

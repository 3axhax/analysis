import { Link } from "react-router-dom";
import metadata from "@shared/config/page-metadata.json";
import { Laboratory } from "@shared/ui/Icons";

export const Logo = () => (
  <Link
    to="/"
    title={`${metadata.name} — расшифровка анализов онлайн`}
    className="relative z-2 mx-3 my-4 flex shrink-0 items-center gap-2 rounded-full border border-white/80 px-3 py-1 text-lg text-white hover:bg-white/10 sm:mx-6 xl:text-xl"
  >
    <Laboratory className="size-5 text-orange-200" />
    {metadata.name}
  </Link>
);

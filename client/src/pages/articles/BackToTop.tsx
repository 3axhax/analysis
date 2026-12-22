import { ArrowUpIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;
  return (
    <button
      type="button"
      aria-label="Вернуться наверх"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white bg-cyan-800 text-white shadow-lg hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <ArrowUpIcon className="size-6" aria-hidden="true" />
    </button>
  );
}

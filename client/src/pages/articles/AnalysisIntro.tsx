import type { ReactNode } from "react";

export function AnalysisIntro({
  image,
  children,
  imageFirst = false,
}: {
  image: ReactNode;
  children: ReactNode;
  imageFirst?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flow-root">
      <div
        className={`${imageFirst ? "" : "order-last"} lg:float-right lg:ml-6 lg:w-1/3 lg:max-w-[280px]`}
      >
        {image}
      </div>
      {children}
    </div>
  );
}

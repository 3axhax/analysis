export const GenderIcon = ({ male }: { male: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="size-5 shrink-0">
    {male ? (
      <><circle cx="9" cy="15" r="6" /><path d="m13 11 8-8M15 3h6v6" /></>
    ) : (
      <><circle cx="12" cy="8" r="6" /><path d="M12 14v9M8 19h8" /></>
    )}
  </svg>
);

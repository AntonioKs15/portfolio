export const Arrow = ({ dir = "right" }: { dir?: "right" | "down" | "out" }) => (
  <svg className={`arrow arrow-${dir}`} viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M1.500 8h12M9 3.500 13.500 8 9 12.500" />
  </svg>
);

export const Cross = ({ className }: { className: string }) => (
  <svg className={`cross ${className}`} viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" aria-hidden="true">
    <path d="M12 0v24M0 12h24" />
  </svg>
);

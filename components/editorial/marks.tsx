export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M2 10 10 2M4 2h6v6" />
    </svg>
  );
}

export function ArrowDown({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M6 1v9M2.5 6.5 6 10l3.5-3.5" />
    </svg>
  );
}

export function PlusMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`plus-mark relative block h-3 w-3 ${className}`}>
      <span className="absolute left-0 top-[5.5px] h-px w-3 bg-current" />
      <span className="absolute left-[5.5px] top-0 h-3 w-px bg-current" />
    </span>
  );
}

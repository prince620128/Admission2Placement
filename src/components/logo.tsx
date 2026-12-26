export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="12" fill="#2a2a8c" />
        <path d="M12 46h12l16-28h12" fill="none" stroke="#ffd21f" strokeWidth="8" strokeLinejoin="round" />
        <circle cx="14" cy="46" r="7" fill="#fff" />
        <circle cx="50" cy="18" r="7" fill="#fff" />
      </svg>
      <span className="text-lg font-bold font-stretch-semi-condensed">Admission2Placement</span>
    </span>
  );
}

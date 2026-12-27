/** Line icons on a 24-pixel grid. Decorative only: the text beside them carries the meaning. */
const paths = {
  school: "M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M12 9.5v.5",
  certificate: "M4 4h16v11H4zM8 8h8M8 11h4M15 13.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM13.5 18l-.5 4 2-1 2 1-.5-4",
  briefcase: "M3 8h18v11H3zM9 8V5h6v3M3 13h18M12 12v2",
  chart: "M4 20h16M6 16v-4M11 16V8M16 16v-6M5 8l5-4 4 3 5-4",
  laptop: "M5 5h14v10H5zM2 19h20M10 19h4",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",
  pen: "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3M12 20h8",
  calculator: "M6 3h12v18H6zM9 6.5h6v2.5H9zM9 13h.01M12 13h.01M15 13h.01M9 17h.01M12 17h.01M15 17h.01",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9",
  library: "M4 4h4v16H4zM8 4h4v16H8zM13.5 5.5l3.8-1 3.7 14.5-3.8 1zM4 8h8",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .8 3.2 2.7 3.5 5.5",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1",
  chip: "M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
  stethoscope: "M6 3H4v6a4.5 4.5 0 0 0 9 0V3h-2M8.5 13.5V16a5 5 0 0 0 10 0v-2M18.5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  hospital: "M4 21V6h16v15M2 21h20M12 8.5v5M9.5 11h5M10 21v-4h4v4",
  shield: "M12 3l8 3v6c0 4.5-3 7.5-8 9-5-1.5-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  compare: "M12 3v18M5 7h4M5 11h4M5 15h4M15 7h4M15 11h4M15 15h4M3 3h18v18H3z",
  route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h3c2 0 2-10 5-10",
  checklist: "M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M11.5 6.5H20M11.5 12.5H20M11.5 18.5H20",
  rupee: "M7 4h10M7 8.5h10M7 13h3.5a4.5 4.5 0 0 0 0-9M7 13l7 7",
  search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20",
  question: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.5v.01",
  ticket: "M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.5a1.5 1.5 0 0 0 0-3zM14 7v2M14 11v2M14 15v2",
  spark: "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v4M17 18h4",
  block: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.7 5.7l12.6 12.6",
  phone: "M5 4h4l1.5 5-2.5 1.5a11 11 0 0 0 5.5 5.5L15 13.5l5 1.5v4a1.5 1.5 0 0 1-1.5 1.5C10.5 20 4 13.5 3.5 5.5A1.5 1.5 0 0 1 5 4z",
  mail: "M3 6h18v12H3zM3.5 6.5L12 13l8.5-6.5",
  chat: "M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5",
  pin: "M12 21c4.5-5 7-8.5 7-11.5a7 7 0 0 0-14 0C5 12.5 7.5 16 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5V12l3 2",
  down: "M6 9l6 6 6-6",
  right: "M9 6l6 6-6 6",
  left: "M15 6l-6 6 6 6",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6L6 18",
  check: "M5 12.5l4.5 4.5L19 7.5",
  print: "M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z",
  plus: "M12 5v14M5 12h14",
  pause: "M8.5 6v12M15.5 6v12",
  play: "M8 5.5v13l10.5-6.5z",
  mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6",
  share: "M12 15V3.5M8 7l4-4 4 4M6 11H5v10h14V11h-1",
  download: "M12 3.5V15M8 11l4 4 4-4M5 17v4h14v-4",
} as const;

export type IconId = keyof typeof paths;

export function Icon({ name, className = "size-5" }: { name: IconId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

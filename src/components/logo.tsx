import full from "./logo-full.webp";
import short from "./logo.webp";

/** The large one has the tagline and is for the footer. The header has room for the name only. */
export function Logo({ large }: { large?: boolean }) {
  const file = large ? full : short;
  return <img src={file.src} width={file.width} height={file.height} alt="Admission2Placement" className={large ? "h-auto w-64" : "h-11 w-auto sm:h-13"} />;
}

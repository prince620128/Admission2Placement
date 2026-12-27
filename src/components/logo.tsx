import mark from "./logo.webp";
import name from "./wordmark.webp";

export function Logo({ large }: { large?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <img src={mark.src} width={mark.width} height={mark.height} alt="" className={`shrink-0 rounded-sm ${large ? "size-14" : "size-10 sm:size-11"}`} />
      <img src={name.src} width={name.width} height={name.height} alt="Admission2Placement" className={`h-auto ${large ? "w-54" : "w-[clamp(8rem,42vw,11.75rem)]"}`} />
    </span>
  );
}

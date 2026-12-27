"use client";

import { useEffect } from "react";
import { Icon } from "./icon";

/** Prints the page, or saves it as a PDF. A link ending in ?print opens the print window by itself. */
export function BrochureButton() {
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("print")) return;
    history.replaceState(history.state, "", location.pathname);
    const timer = setTimeout(() => window.print(), 600);
    return () => clearTimeout(timer);
  }, []);
  return (
    <button type="button" onClick={() => window.print()} className="btn-quiet no-print bg-white">
      <Icon name="download" className="size-4.5" />
      Save the brochure
    </button>
  );
}

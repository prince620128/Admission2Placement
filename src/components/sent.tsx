"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The message that replaces a form once it is saved. The form is taller than the message,
 * so without this the page stays where the button was and the message sits above the screen.
 */
export function Sent({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "nearest" });
  }, []);
  return (
    <div ref={ref} role="status" tabIndex={-1} className={`outline-none ${className ?? ""}`}>
      {children}
    </div>
  );
}

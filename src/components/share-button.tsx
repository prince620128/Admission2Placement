"use client";

import type { ReactNode } from "react";
import { site } from "@/config/site";
import { Icon } from "./icon";

/** Opens the phone's own share sheet. Where there is none, it opens WhatsApp with the message ready. */
export function ShareButton({ title, text, path, className = "", children = "Share" }: { title: string; text: string; path: string; className?: string; children?: ReactNode }) {
  async function share() {
    const url = `${site.url}${path}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        // Closed without choosing an app. Nothing to do.
      }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n\n${url}`)}`, "_blank", "noopener");
  }
  return (
    <button type="button" onClick={share} className={`btn-quiet no-print ${className}`}>
      <Icon name="share" className="size-4" />
      {children}
    </button>
  );
}

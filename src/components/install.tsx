"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Icon } from "./icon";

type InstallEvent = Event & { prompt(): Promise<unknown>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

let offer: InstallEvent | null = null;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((l) => l());

// The browser makes the offer once, often before React is ready, so it is caught here.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    offer = e as InstallEvent;
    tell();
  });
  window.addEventListener("appinstalled", () => {
    offer = null;
    tell();
  });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
const kind = (): "offer" | "iphone" | "none" => {
  if (offer) return "offer";
  const iphone = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return iphone && !matchMedia("(display-mode: standalone)").matches ? "iphone" : "none";
};

/** Keeps opened pages for a bad connection. Off while developing, where it would hide changes. */
export function OfflineReady() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js")
      .then(() => navigator.serviceWorker.ready)
      .then((r) => {
        const files = performance.getEntriesByType("resource").map((e) => e.name).filter((n) => n.startsWith(`${location.origin}/_next/static/`));
        r.active?.postMessage({ keep: [location.pathname, "/", ...files] });
      })
      .catch(() => {});
  }, []);
  return null;
}

/** Shown only where the site can be installed, and not once it is. */
export function InstallButton({ className = "" }: { className?: string }) {
  const how = useSyncExternalStore(subscribe, kind, () => "none");
  const [steps, setSteps] = useState(false);
  if (how === "none") return null;
  return (
    <div className={`no-print ${className}`}>
      <button
        type="button"
        aria-expanded={how === "iphone" ? steps : undefined}
        onClick={async () => {
          if (!offer) return setSteps(!steps);
          await offer.prompt();
          await offer?.userChoice;
          // An offer can be used only once.
          offer = null;
          tell();
        }}
        className="btn-quiet bg-white"
      >
        <Icon name="download" className="size-4" />
        Install the app
      </button>
      {how === "iphone" && steps && <p className="mt-2 max-w-[34ch] text-sm text-ink-soft">In Safari, tap Share, then Add to Home Screen.</p>}
    </div>
  );
}

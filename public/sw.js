/*
 * Keeps pages the visitor has opened, so they still open on a bad connection.
 * The network always comes first for pages, so nobody sees an old fee while online.
 * Staff pages, applications and status checks are never kept.
 */
const PAGES = "a2p-pages-1";
const FILES = "a2p-files-1";
const OFFLINE = "/offline.html";
const PRIVATE = /^\/(admin|apply|track|contact)(\/|$)/;
const LASTING = /^\/(_next\/static|logos|photos|app)\//;

/** Cloudflare redirects .html addresses, and a browser refuses a redirected answer for a page. So a clean copy is saved. */
async function saveOffline() {
  const response = await fetch(OFFLINE, { cache: "reload" });
  if (!response.ok) throw new Error(`Offline page: ${response.status}`);
  const copy = new Response(await response.text(), { headers: { "Content-Type": "text/html; charset=utf-8" } });
  await (await caches.open(PAGES)).put(OFFLINE, copy);
}

self.addEventListener("install", (event) => {
  event.waitUntil(saveOffline().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith("a2p-") && n !== PAGES && n !== FILES).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

async function keep(name, request, response, most) {
  const cache = await caches.open(name);
  await cache.put(request, response);
  const keys = await cache.keys();
  const extra = keys.filter((k) => !k.url.endsWith(OFFLINE));
  for (const old of extra.slice(0, Math.max(0, extra.length - most))) await cache.delete(old);
}

const good = (response) => response.ok && response.type === "basic" && !response.redirected;

async function page(event) {
  const { request } = event;
  try {
    const response = await fetch(request);
    if (good(response)) event.waitUntil(keep(PAGES, request, response.clone(), 60));
    return response;
  } catch {
    // The list page is one file: its filters are worked out in the browser.
    return (await caches.match(request)) ?? (await caches.match(request, { ignoreSearch: true })) ?? caches.match(OFFLINE);
  }
}

async function file(event) {
  const kept = await caches.match(event.request);
  if (kept) return kept;
  const response = await fetch(event.request);
  if (good(response)) event.waitUntil(keep(FILES, event.request, response.clone(), 300));
  return response;
}

async function searchList(event) {
  const kept = await caches.match(event.request);
  const fresh = fetch(event.request).then(async (response) => {
    if (good(response)) await keep(FILES, event.request, response.clone(), 300);
    return response;
  });
  if (!kept) return fresh;
  event.waitUntil(fresh.catch(() => {}));
  return kept;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;
  if (request.mode === "navigate") {
    // A private page still gets the offline notice, but is never kept.
    if (PRIVATE.test(url.pathname)) event.respondWith(fetch(request).catch(() => caches.match(OFFLINE)));
    else event.respondWith(page(event));
  } else if (LASTING.test(url.pathname)) event.respondWith(file(event));
  else if (url.pathname === "/search.json") event.respondWith(searchList(event));
});

/** The first page opens before this file is running, so the page sends its own address and files. */
self.addEventListener("message", (event) => {
  const list = Array.isArray(event.data?.keep) ? event.data.keep.slice(0, 80) : [];
  event.waitUntil(
    Promise.allSettled(
      list.map(async (href) => {
        const url = new URL(href, location.origin);
        const lasting = LASTING.test(url.pathname);
        if (url.origin !== location.origin || (!lasting && PRIVATE.test(url.pathname)) || (await caches.match(url.href))) return;
        const response = await fetch(url.href);
        if (good(response)) await keep(lasting ? FILES : PAGES, url.href, response, lasting ? 300 : 60);
      }),
    ),
  );
});

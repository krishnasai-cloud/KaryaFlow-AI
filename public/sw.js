const cache = "karya-v2";
self.addEventListener("activate", (e) => e.waitUntil(caches.delete("karya-v1")));
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches.open(cache).then(async (c) => {
      const html = await (await fetch("/")).text();
      await c.addAll([
        "/",
        "/192.png",
        "/512.png",
        "/manifest.webmanifest",
        ...Array.from(html.matchAll(/"([/]assets[/][^"]+)"/g), (m) => m[1]),
      ]);
    }),
  ),
);
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (
    u.origin !== location.origin ||
    e.request.method !== "GET" ||
    !(
      /^\/assets\//.test(u.pathname) ||
      ["/", "/192.png", "/512.png", "/manifest.webmanifest"].includes(
        u.pathname,
      )
    )
  )
    return;
  e.respondWith(
    (async () => {
      const c = await caches.open(cache);
      if (u.pathname.startsWith("/assets/")) {
        const hit = await c.match(e.request);
        if (hit) return hit;
      }
      return fetch(e.request)
      .then((r) => {
        if (r.ok) {
          const copy = r.clone();
          caches.open(cache).then((c) => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => c.match(e.request));
    })(),
  );
});

const cache = "karya-v3";
self.addEventListener("activate", (e) => e.waitUntil(Promise.all([caches.delete("karya-v1"), caches.delete("karya-v2"), self.clients.claim()])));
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches.open(cache).then(async (c) => {
      const shell = await fetch("/", {cache:"reload"});
      if (!shell.ok) throw Error("Shell unavailable");
      const html = await shell.clone().text();
      await c.addAll([
        "/192.png",
        "/512.png",
        "/manifest.webmanifest",
        ...Array.from(html.matchAll(/"([/]assets[/][^"]+)"/g), (m) => m[1]),
      ]);
      await c.put("/", shell);
    }),
  ),
);
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (
    u.search ||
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

const cache = "karya-v1";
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
    fetch(e.request)
      .then((r) => {
        if (r.ok) {
          const copy = r.clone();
          caches.open(cache).then((c) => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => caches.match(e.request)),
  );
});

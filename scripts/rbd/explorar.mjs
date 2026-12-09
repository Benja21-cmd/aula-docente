// Explora dónde publica el Mineduc el directorio oficial de establecimientos (solo imprime, no cambia nada).
const mostrar = (...a) => console.log(...a);

async function json(url) {
  const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 krentia-rbd" } });
  mostrar("GET", url, r.status);
  return r.ok ? r.json() : null;
}

const consultas = [
  "directorio oficial establecimientos educacionales",
  "directorio establecimientos educacionales",
];
for (const q of consultas) {
  const d = await json(
    `https://datos.gob.cl/api/3/action/package_search?q=${encodeURIComponent(q)}&rows=15`,
  );
  for (const p of d?.result?.results ?? []) {
    mostrar("\n# paquete:", p.name, "|", p.title, "|", p.organization?.name, "|", p.metadata_modified);
    for (const r of p.resources ?? []) mostrar("   -", r.format, r.name, "|", r.url);
  }
}

for (const url of [
  "https://datosabiertos.mineduc.cl/directorio-de-establecimientos/",
  "https://datosabiertos.mineduc.cl/directorio-oficial-de-establecimientos-educacionales/",
]) {
  try {
    const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 krentia-rbd" } });
    mostrar("\nGET", url, r.status);
    if (!r.ok) continue;
    const html = await r.text();
    const enlaces = [...html.matchAll(/href="([^"]+\.(?:zip|rar|csv|xlsx?|7z)[^"]*)"/gi)].map((m) => m[1]);
    mostrar([...new Set(enlaces)].join("\n") || "(sin enlaces a archivos)");
  } catch (e) {
    mostrar("falló", url, String(e));
  }
}

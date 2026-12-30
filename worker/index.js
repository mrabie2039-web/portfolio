// Serves the portfolio from KV and accepts new builds only from this repository's GitHub Actions run on main.
// Files are stored once under their content hash; a release is the map of path -> hash.
const REPO = "mrabie2039-web/portfolio", AUD = "portfolio", ISS = "https://token.actions.githubusercontent.com";
const TYPES = { html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", json: "application/json; charset=utf-8", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", mp4: "video/mp4", webm: "video/webm", woff2: "font/woff2", pdf: "application/pdf", txt: "text/plain; charset=utf-8", xml: "application/xml", ico: "image/x-icon", webmanifest: "application/manifest+json" };
const CSP = (inline) => "default-src 'self'; script-src 'self'" + (inline ? " 'unsafe-inline'" : "") + "; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob: https:; media-src 'self' blob: https:; connect-src 'self' https://*.supabase.co; frame-src https://www.youtube-nocookie.com https://www.youtube.com https://drive.google.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";
const SEC = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "Strict-Transport-Security": "max-age=31536000" };
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
let rel, at = 0, jwks, jat = 0; const mem = new Map(); let memSize = 0;
async function allowed(req) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer /i, ""), [h, p, s] = tok.split("."); if (!s) return false;
  const head = JSON.parse(new TextDecoder().decode(b64(h))), c = JSON.parse(new TextDecoder().decode(b64(p)));
  if (head.alg !== "RS256") return false;
  if (!jwks || Date.now() - jat > 3600000) { jwks = (await (await fetch(ISS + "/.well-known/jwks")).json()).keys; jat = Date.now(); }
  const jwk = jwks.find(k => k.kid === head.kid); if (!jwk) { jwks = null; return false; }
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64(s), new TextEncoder().encode(h + "." + p)))) return false;
  const now = Date.now() / 1000;
  return c.iss === ISS && c.aud === AUD && c.repository === REPO && c.ref === "refs/heads/main" && c.exp > now && (c.nbf || 0) < now + 60;
}
async function release(env) {
  if (!rel || Date.now() - at > 30000) { try { rel = await env.SITE.get("release", "json") || rel; at = Date.now(); } catch (e) { if (!rel) throw e; } }
  return rel;
}
async function body(env, hash) {
  if (mem.has(hash)) return mem.get(hash);
  const d = await env.SITE.get("f:" + hash, { type: "arrayBuffer", cacheTtl: 86400 });
  if (d && d.byteLength < 4e6) { if (memSize > 4e7) { mem.clear(); memSize = 0; } mem.set(hash, d); memSize += d.byteLength; }
  return d;
}
function resolve(r, path) {
  let n = decodeURIComponent(path).replace(/^\/+/, "");
  const has = k => Object.hasOwn(r.files, k);
  if (n === "" ) return "index.html";
  if (has(n)) return n;
  if (has(n.replace(/\/?$/, "/index.html"))) return n.replace(/\/?$/, "/index.html");
  if (!/\.[a-z0-9]+$/i.test(n)) return "index.html"; // client-side routes such as /p/zawaya
  return null;
}
const page404 = () => new Response("Not found", { status: 404, headers: { ...SEC, "Content-Type": "text/plain; charset=utf-8" } });
export default { async fetch(req, env) {
  const u = new URL(req.url);
  if (u.pathname.startsWith("/__")) {
    if (!(await allowed(req).catch(() => false))) return new Response("Forbidden", { status: 403 });
    if (u.pathname === "/__missing" && req.method === "POST") {
      const { hashes } = await req.json(), out = [];
      for (const h of hashes) if (!/^[0-9a-f]{16,64}$/.test(h) || !(await env.SITE.get("f:" + h, { type: "stream" }).then(s => (s && s.cancel(), !!s)))) out.push(h);
      return Response.json({ missing: out });
    }
    const m = u.pathname.match(/^\/__file\/([0-9a-f]{16,64})$/);
    if (m && req.method === "PUT") { await env.SITE.put("f:" + m[1], await req.arrayBuffer()); return new Response("ok"); }
    if (u.pathname === "/__release" && req.method === "POST") {
      const b = await req.json(); if (!b.files?.["index.html"]) return new Response("Incomplete build", { status: 400 });
      await env.SITE.put("release", JSON.stringify({ commit: b.commit, files: b.files, at: new Date().toISOString() })); rel = null;
      return new Response("Published " + b.commit);
    }
    return new Response("Not found", { status: 404 });
  }
  if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405 });
  const r = await release(env); if (!r) return new Response("The site is being prepared. Please come back shortly.", { status: 503, headers: { "Retry-After": "60", "Content-Type": "text/plain; charset=utf-8" } });
  const name = resolve(r, u.pathname); if (!name) return page404();
  const hash = r.files[name], ext = name.split(".").pop().toLowerCase();
  const headers = { ...SEC, "Content-Type": TYPES[ext] || "application/octet-stream", ETag: '"' + hash + '"', "Accept-Ranges": "bytes",
    "Cache-Control": ext === "html" ? "no-cache" : /^(mp4|webm|jpg|jpeg|webp|png|woff2|svg)$/.test(ext) ? "public, max-age=604800" : "public, max-age=300, must-revalidate" };
  if (ext === "html") { headers["Content-Security-Policy"] = CSP(name.startsWith("demo/")); headers["X-Frame-Options"] = "DENY"; }
  if ((req.headers.get("if-none-match") || "").includes(hash)) return new Response(null, { status: 304, headers });
  const d = await body(env, hash); if (!d) return page404();
  const range = req.headers.get("range"), mr = range && range.match(/^bytes=(\d*)-(\d*)$/);
  if (mr) {
    const size = d.byteLength; let s = mr[1] === "" ? size - +mr[2] : +mr[1], e = mr[1] === "" || mr[2] === "" ? size - 1 : Math.min(+mr[2], size - 1);
    if (s < 0) s = 0;
    if (s > e || s >= size) return new Response(null, { status: 416, headers: { ...headers, "Content-Range": "bytes */" + size } });
    return new Response(req.method === "HEAD" ? null : d.slice(s, e + 1), { status: 206, headers: { ...headers, "Content-Range": `bytes ${s}-${e}/${size}`, "Content-Length": String(e - s + 1) } });
  }
  return new Response(req.method === "HEAD" ? null : d, { headers });
} };

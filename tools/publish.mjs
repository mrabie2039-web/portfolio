// Runs in GitHub Actions: uploads dist/ to the portfolio Worker, signed with the run's own OIDC token.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, relative } from "node:path";
const SITE = process.env.SITE_URL || "https://portfolio.mrabie.workers.dev", DIST = "dist";
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = {}, data = {};
for (const p of walk(DIST)) { const b = readFileSync(p), h = createHash("sha256").update(b).digest("hex").slice(0, 32), n = relative(DIST, p).split("\\").join("/"); files[n] = h; data[h] = b; }
async function token() {
  const r = await fetch(process.env.ACTIONS_ID_TOKEN_REQUEST_URL + "&audience=portfolio", { headers: { Authorization: "Bearer " + process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN } });
  return (await r.json()).value;
}
async function call(path, init) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(SITE + path, { ...init, headers: { ...init.headers, Authorization: "Bearer " + await token() } });
    if (r.ok) return r; if (r.status < 500) throw new Error(path + " " + r.status + " " + await r.text());
    await new Promise(s => setTimeout(s, 3000 * (i + 1)));
  }
  throw new Error(path + " kept failing");
}
const { missing } = await (await call("/__missing", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ hashes: Object.keys(data) }) })).json();
console.log(Object.keys(files).length, "files,", missing.length, "new");
for (const h of missing) await call("/__file/" + h, { method: "PUT", headers: { "Content-Type": "application/octet-stream" }, body: data[h] });
console.log(await (await call("/__release", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ commit: (process.env.GITHUB_SHA || "local").slice(0, 7), files }) })).text());

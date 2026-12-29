// A local preview of the gallery's web build as the site serves it, the
// pages at paths (`/combobox`): `node tools/serve.mjs <dir>
// [--port 8080] [--prefix /]`, where `<dir>` is what
// `nsh package --target web` wrote (the folder holding index.html). Node's
// own modules only. A path under the prefix with no file behind it gets
// index.html, and every index.html served gets `<base href="<prefix>">` at the
// start of its <head>, so a page one level down still loads the site's files.
// `/` moves to the prefix. Listens on 127.0.0.1 only.
//
// `--pages` serves a folder as the site's host, Cloudflare Pages, does instead (the whole site from
// `website/scripts/build-site.sh`): a path is its file, `<path>.html` or
// `<path>/index.html`, else `404.html` with a 404; the files as they are,
// gzipped when the browser takes it (as Pages does), cached in memory.
//
// The browser's tab and a tag at the page's corner name the branch this file
// is checked out on, so that the previews of several tasks open at once can
// be told apart; `--label <name>` names the task instead, `--label ""`
// nothing. A headless browser gets the page without them: `shot.mjs` takes
// and measures the site as it is.

import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const opt = (name, d) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : d; };
const root = resolve(args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--")) ?? ".");
const port = Number(opt("--port", "8080"));
const pages = args.includes("--pages");
const zipped = new Map();
const prefix = `/${opt("--prefix", "/").replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".wasm": "application/wasm",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
};

/** The file under `root` a site path names, or null (none, a folder without index.html, or outside `root`). */
async function fileOf(path) {
  const file = normalize(join(root, path));
  if (file !== root && !file.startsWith(root + sep)) return null;
  try {
    const s = await stat(file);
    if (s.isFile()) return file;
    if (s.isDirectory()) {
      const index = join(file, "index.html");
      if ((await stat(index)).isFile()) return index;
    }
  } catch {}
  return null;
}

/** The branch, or a detached checkout's commit; nothing outside a repository. */
function branch() {
  const git = (...args) =>
    execFileSync("git", ["-C", dirname(fileURLToPath(import.meta.url)), ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  try {
    return git("branch", "--show-current") || git("rev-parse", "--short", "HEAD");
  } catch {
    return "";
  }
}
const label = opt("--label", null) ?? branch();

/** Run in the page: puts `label` first in the title, whatever the app sets later, and in a tag that lets presses through. */
function mark(label) {
  // The site's demos and the phone preview are frames of its pages.
  if (window.top !== window) return;
  const name = () => {
    if (!document.title.startsWith(`[${label}]`)) document.title = `[${label}] ${document.title}`;
  };
  name();
  new MutationObserver(name).observe(document.head, { childList: true, characterData: true, subtree: true });
  addEventListener("DOMContentLoaded", () => {
    const tag = document.createElement("div");
    tag.textContent = label;
    tag.setAttribute("aria-hidden", "true");
    tag.style.cssText =
      "position:fixed;left:12px;bottom:12px;z-index:2147483647;pointer-events:none;max-width:calc(100vw - 24px);overflow:hidden;" +
      "text-overflow:ellipsis;white-space:nowrap;padding:5px 10px;border-radius:999px;background:#111827e6;color:#fff;" +
      "font:600 12px/16px ui-monospace,Menlo,monospace;box-shadow:0 0 0 1px #ffffff33,0 4px 12px #00000040";
    document.body.append(tag);
  });
}

/** `body`, a page for `req`, with the label. */
function labelled(body, req) {
  if (!label || /Headless/.test(req.headers["user-agent"] ?? "")) return body;
  const name = JSON.stringify(label).replace(/</g, "\\u003c");
  return Buffer.from(body.toString("utf8").replace(/<\/head>/i, () => `<script>(${mark})(${name})</script></head>`));
}

const withBase = (html) => html.replace(/<head([^>]*)>/i, `<head$1>\n<base href="${prefix}">`);

createServer(async (req, res) => {
  const path = decodeURIComponent((req.url ?? "/").split(/[?#]/)[0]);
  if (!path.startsWith(prefix)) {
    if (`${path}/` === prefix || path === "/") {
      res.writeHead(302, { location: prefix });
      return res.end();
    }
    res.writeHead(404, { "content-type": "text/plain" });
    return res.end("Not under the site's prefix\n");
  }
  const rest = path.slice(prefix.length);
  if (pages) {
    const found = (await fileOf(rest)) ?? (rest && !rest.endsWith("/") ? await fileOf(`${rest}.html`) : null);
    const file = found ?? join(root, "404.html");
    try {
      let body = await readFile(file);
      const html = extname(file) === ".html";
      if (html) body = labelled(body, req);
      // A labelled page is asked for again each time: another task's preview may have had this port.
      const headers = { "content-type": types[extname(file)] ?? "application/octet-stream", "cache-control": html && label ? "no-store" : "max-age=600" };
      if (/\bgzip\b/.test(req.headers["accept-encoding"] ?? "") && !/\.(png|jpe?g|webp|avif|woff2?)$/.test(file)) {
        const key = createHash("sha1").update(body).digest("hex");
        body = zipped.get(key) ?? zipped.set(key, gzipSync(body, { level: 9 })).get(key);
        headers["content-encoding"] = "gzip";
      }
      res.writeHead(found ? 200 : 404, headers);
      return res.end(req.method === "HEAD" ? undefined : body);
    } catch {
      res.writeHead(404, { "content-type": "text/plain" });
      return res.end("Not found\n");
    }
  }
  // A path with no file behind it is a page: the app reads it from the address.
  const file = (await fileOf(rest)) ?? join(root, "index.html");
  try {
    let body = await readFile(file);
    const type = types[extname(file)] ?? "application/octet-stream";
    if (extname(file) === ".html") body = labelled(Buffer.from(withBase(body.toString("utf8"))), req);
    res.writeHead(200, { "content-type": type, "cache-control": "no-store" });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found\n");
  }
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}${prefix} serves ${root}${label && `, labelled ${label}`}`));

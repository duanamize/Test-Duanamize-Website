// Post-build fix for a Next.js 16.4 static-export mismatch.
// The export writes segment prefetch files as  <route>/__next.<a>/<b>/__PAGE__.txt
// but the client router requests             <route>/__next.<a>.<b>.__PAGE__.txt
// so every Link prefetch 404s. Copy each file to the flat name the client asks for.
// Remove this script once Next.js writes the flat names itself.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

let copied = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(p)) {
        const flat = relative(dir, file).split(sep).join(".");
        copyFileSync(file, join(dir, flat));
        copied++;
      }
    } else {
      walk(p);
    }
  }
}

walk(OUT);
console.log(`fix-export-prefetch: wrote ${copied} flat prefetch file(s)`);

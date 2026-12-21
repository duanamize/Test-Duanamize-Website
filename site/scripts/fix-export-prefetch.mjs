// Post-build fix for a Next.js 16.4 static-export mismatch.
// The export writes segment prefetch files as  <route>/__next.<a>/<b>/__PAGE__.txt
// but the client router requests             <route>/__next.<a>.<b>.__PAGE__.txt
// so every Link prefetch 404s. Copy each file to the flat name the client asks for.
// Remove this script once Next.js writes the flat names itself.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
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
        const flat = join(dir, relative(dir, file).split(sep).join("."));
        if (existsSync(flat)) continue; // Next.js already wrote it
        copyFileSync(file, flat);
        copied++;
      }
    } else {
      walk(p);
    }
  }
}

if (!existsSync(OUT)) {
  console.error(`fix-export-prefetch: ${OUT} not found. Is output: "export" still set in next.config.ts?`);
  process.exit(1);
}
walk(OUT);
if (copied === 0) {
  // Fail loudly: either Next.js changed its layout or fixed the bug. Check prefetch requests in the
  // browser (no 404s for __next.*.txt) and delete this script and the postbuild entry if fixed.
  console.error("fix-export-prefetch: no nested __next.* prefetch files needed copying. Is this workaround obsolete?");
  process.exit(1);
}
console.log(`fix-export-prefetch: wrote ${copied} flat prefetch file(s)`);

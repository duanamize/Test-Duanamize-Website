// Post-build fix for a Next.js 16.4 static-export mismatch, seen on Windows builds.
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
let flatFound = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) {
      if (name.startsWith("__next.") && name.endsWith(".txt")) flatFound++;
      continue;
    }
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
if (copied === 0 && flatFound === 0) {
  // Neither layout found: Next.js changed how it writes prefetch files. Check prefetch requests in
  // the browser (no 404s for __next.*.txt) and update or delete this script.
  console.error("fix-export-prefetch: no __next.* prefetch files found in either layout. Did Next.js change?");
  process.exit(1);
}
console.log(`fix-export-prefetch: wrote ${copied} flat prefetch file(s); ${flatFound} already present`);

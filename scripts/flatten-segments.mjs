// Static export on Windows writes the navigation data as nested folders
// (__next.services/$d$slug/__PAGE__.txt) but the browser asks for one dotted
// file name (__next.services.$d$slug.__PAGE__.txt). Copy each to that name.
import { copyFileSync, readdirSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

let count = 0;
const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    const path = join(dir, e.name);
    if (!e.name.startsWith("__next.")) {
      walk(path);
      continue;
    }
    for (const f of files(path)) {
      copyFileSync(f, join(dir, relative(dir, f).split(sep).join(".")));
      count++;
    }
    rmSync(path, { recursive: true });
  }
};

walk("out");
// The quote form handler, for hosts that run PHP.
copyFileSync("hosting/lead.php", "out/lead.php");
console.log(`flattened ${count} navigation files`);

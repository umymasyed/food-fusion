import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const levels = {
  config: 0,
  utils: 0,
  types: 0,
  ui: 1,
  "api-client": 1,
  "auth-client": 2,
  realtime: 1,
  offline: 1,
  features: 3,
  "test-utils": 3,
};
function check(dir, level) {
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".turbo"].includes(f.name)) continue;
    const path = join(dir, f.name);
    if (f.isDirectory()) {
      check(path, level);
      continue;
    }
    if (!/\.tsx?$/.test(path)) continue;
    for (const match of readFileSync(path, "utf8").matchAll(
      /from\s+["']@ff\/([\w-]+)/g,
    )) {
      if ((levels[match[1]] ?? 99) >= level)
        throw Error(
          "Check dependency direction in " + path + " for " + match[1],
        );
    }
  }
}
for (const [name, level] of Object.entries(levels))
  check("packages/" + name + "/src", level);
check("apps", 4);

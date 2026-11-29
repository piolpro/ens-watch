import { build } from "esbuild";
import { chmodSync, mkdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });

const esmBanner = [
  "import { createRequire as __ensWatchCreateRequire } from 'node:module';",
  "const require = __ensWatchCreateRequire(import.meta.url);",
].join("\n");

await Promise.all([
  build({
    entryPoints: ["src/cli.ts"],
    bundle: true,
    platform: "node",
    target: "node20",
    format: "esm",
    outfile: "dist/cli.js",
    banner: {
      js: `#!/usr/bin/env node\n${esmBanner}`,
    },
    minifySyntax: true,
    sourcemap: false,
  }),
  build({
    entryPoints: ["src/index.ts"],
    bundle: true,
    platform: "node",
    target: "node20",
    format: "esm",
    outfile: "dist/index.js",
    banner: {
      js: esmBanner,
    },
    minifySyntax: true,
    sourcemap: false,
  }),
]);

chmodSync("dist/cli.js", 0o755);
console.log("Built dist/cli.js and dist/index.js");

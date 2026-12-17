import fs from "node:fs";
import path from "node:path";

/**
 * Server-only: maps each photo's filename stem to its public URL.
 * Runs at build time for static pages, so new photos need a rebuild.
 * Appends mtime so Next/browser caches invalidate when a file is replaced.
 */
export function getMemberImages(): Record<string, string> {
  const directory = path.join(process.cwd(), "public", "members");

  return Object.fromEntries(
    fs
      .readdirSync(directory)
      .filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
      .map((file) => {
        const stem = file.replace(/\.[^.]+$/, "");
        const mtime = fs.statSync(path.join(directory, file)).mtimeMs;
        return [stem, `/members/${file}?v=${Math.trunc(mtime)}`];
      }),
  );
}

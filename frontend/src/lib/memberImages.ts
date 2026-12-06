import fs from "node:fs";
import path from "node:path";

/**
 * Server-only: maps each photo's filename stem to its public URL.
 * Runs at build time for static pages, so new photos need a rebuild.
 */
export function getMemberImages(): Record<string, string> {
  const directory = path.join(process.cwd(), "public", "members");

  return Object.fromEntries(
    fs
      .readdirSync(directory)
      .filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
      .map((file) => [file.replace(/\.[^.]+$/, ""), `/members/${file}`]),
  );
}

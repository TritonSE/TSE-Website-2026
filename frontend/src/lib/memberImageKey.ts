/**
 * Turns a person ID ("Vivian Liu 0") into the filename stem used in
 * public/members/ (vivian_liu_0).
 */
export function memberImageKey(id: string): string {
  return id
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

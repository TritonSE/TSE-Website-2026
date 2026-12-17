/**
 * Builds a comparator for Array.prototype.sort from a function that maps each
 * item to a tuple of sort keys. Tuples are compared element by element, so
 * earlier keys take priority and later keys break ties.
 */
export function makeComparator<T>(
  getKeys: (item: T) => readonly (string | number)[],
): (a: T, b: T) => number {
  return (a, b) => {
    const keysA = getKeys(a);
    const keysB = getKeys(b);

    for (let i = 0; i < Math.min(keysA.length, keysB.length); i++) {
      const x = keysA[i];
      const y = keysB[i];
      if (x < y) return -1;
      if (x > y) return 1;
    }

    return keysA.length - keysB.length;
  };
}

/** Throws if two items in the list share the same value for `key`. */
export function assertUniqueKey<T, K extends keyof T>(
  items: readonly T[],
  key: K,
): void {
  const seen = new Set<T[K]>();

  for (const item of items) {
    const value = item[key];
    if (seen.has(value)) {
      throw new Error(`Duplicate ${String(key)}: ${JSON.stringify(value)}`);
    }
    seen.add(value);
  }
}

export function differenceInts(
  first: Iterable<number>,
  second: Iterable<number>,
): number[] {
  const excludeSet = new Set<number>(second);
  const result: number[] = [];
  const seen = new Set<number>();
  for (const value of first) {
    if (!excludeSet.has(value) && !seen.has(value)) {
      seen.add(value);
      result.push(value);
    }
  }
  return result;
}

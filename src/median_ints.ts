export function medianInts(values: readonly number[]): number {
  if (values.length === 0) {
    throw new Error('Input array cannot be empty');
  }
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    const left = sorted[mid - 1];
    const right = sorted[mid];
    if (left === undefined || right === undefined) {
      throw new Error('Index out of bounds');
    }
    return (left + right) / 2;
  }
  const val = sorted[mid];
  if (val === undefined) {
    throw new Error('Index out of bounds');
  }
  return val;
}

export function chunkInts(numbers: number[], size: number): number[][] {
  if (!Number.isInteger(size) || size <= 0) {
    throw new Error('Size must be a positive integer.');
  }
  if (numbers.length === 0) {
    return [];
  }
  const result: number[][] = [];
  for (let i = 0; i < numbers.length; i += size) {
    result.push(numbers.slice(i, i + size));
  }
  return result;
}

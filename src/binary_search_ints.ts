export function binarySearchInts(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const current = arr[mid];
    if (current === target) {
      result = mid;
      right = mid - 1;
    } else if (current < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return result;
}

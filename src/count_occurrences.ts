export function countOccurrences(text: string, needle: string): number {
  if (needle === '') {
    return 0;
  }
  let count = 0;
  let position = 0;
  while (true) {
    const foundIndex = text.indexOf(needle, position);
    if (foundIndex === -1) {
      break;
    }
    count++;
    position = foundIndex + needle.length;
  }
  return count;
}

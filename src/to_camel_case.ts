export function toCamelCase(input: string): string {
  const segments = input.split('_');
  let result = '';
  let isFirstNonEmpty = true;

  for (const segment of segments) {
    if (segment.length === 0) {
      continue;
    }

    const lowerSegment = segment.toLowerCase();
    if (isFirstNonEmpty) {
      result += lowerSegment;
      isFirstNonEmpty = false;
    } else {
      result += lowerSegment.charAt(0).toUpperCase() + lowerSegment.slice(1);
    }
  }

  return result;
}

export function normalizeWhitespace(input: string): string {
  if (typeof input !== 'string') {
    throw new TypeError('Input must be a string');
  }
  return input.trim().replace(/\s+/g, ' ');
}

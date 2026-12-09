export function rotateString(input: string, offset: number): string {
  if (typeof input !== 'string') {
    throw new TypeError('Input must be a string.');
  }
  if (!Number.isInteger(offset) || offset < 0) {
    throw new RangeError('Offset must be a nonnegative integer.');
  }

  const codePoints = Array.from(input);
  const length = codePoints.length;

  if (length === 0) {
    return '';
  }

  const effectiveOffset = offset % length;

  if (effectiveOffset === 0) {
    return input;
  }

  const rotated = codePoints
    .slice(effectiveOffset)
    .concat(codePoints.slice(0, effectiveOffset));
  return rotated.join('');
}

/**
 * Compute the Levenshtein distance between two strings by Unicode code points.
 *
 * @param a - The first string.
 * @param b - The second string.
 * @returns The minimum number of single-character edits (insertions, deletions, or substitutions) required to change one string into the other.
 */
export function levenshteinDistance(a: string, b: string): number {
  const codePointsA = Array.from(a);
  const codePointsB = Array.from(b);

  const lenA = codePointsA.length;
  const lenB = codePointsB.length;

  if (lenA === 0) {
    return lenB;
  }
  if (lenB === 0) {
    return lenA;
  }

  let prevRow: number[] = new Array(lenB + 1);
  let currRow: number[] = new Array(lenB + 1);

  for (let j = 0; j <= lenB; j++) {
    prevRow[j] = j;
  }

  for (let i = 1; i <= lenA; i++) {
    currRow[0] = i;

    for (let j = 1; j <= lenB; j++) {
      const cost = codePointsA[i - 1] === codePointsB[j - 1] ? 0 : 1;
      const deletion = prevRow[j] + 1;
      const insertion = currRow[j - 1] + 1;
      const substitution = prevRow[j - 1] + cost;

      currRow[j] = Math.min(deletion, insertion, substitution);
    }

    const temp = prevRow;
    prevRow = currRow;
    currRow = temp;
  }

  return prevRow[lenB];
}

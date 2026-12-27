export function firstNonBlank(strings: Iterable<string>): string | null {
  for (const str of strings) {
    if (typeof str !== 'string') {
      continue;
    }
    let isBlank = true;
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (code !== 32 && code !== 9 && code !== 10 && code !== 13) {
        isBlank = false;
        break;
      }
    }
    if (!isBlank) {
      return str;
    }
  }
  return null;
}

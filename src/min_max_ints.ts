export function minMaxInts(numbers: number[]): { min: number; max: number } {
  if (numbers.length === 0) {
    throw new Error('Input sequence cannot be empty');
  }
  let min = numbers[0];
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    const value = numbers[i];
    if (value < min) {
      min = value;
    }
    if (value > max) {
      max = value;
    }
  }
  return { min, max };
}

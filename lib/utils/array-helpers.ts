export function generateRandomArray(size: number, min = 1, max = 100): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min)
}

export function generateSortedArray(size: number, min = 1, max = 100): number[] {
  const arr = generateRandomArray(size, min, max)
  return arr.sort((a, b) => a - b)
}

export function generateReverseSortedArray(size: number, min = 1, max = 100): number[] {
  const arr = generateRandomArray(size, min, max)
  return arr.sort((a, b) => b - a)
}

export function swap(arr: number[], i: number, j: number): void {
  ;[arr[i], arr[j]] = [arr[j], arr[i]]
}

export function copyArray(arr: number[]): number[] {
  return [...arr]
}

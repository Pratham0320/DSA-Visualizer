import type { AlgorithmStep, AlgorithmResult } from "@/lib/types"

export function countingSortSteps(arr: number[]): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const array = [...arr]
  const comparisons = 0
  const swaps = 0

  const max = Math.max(...array)
  const min = Math.min(...array)
  const range = max - min + 1
  const count = new Array(range).fill(0)
  const output = new Array(array.length)

  steps.push({
    array: [...array],
    description: `Range: ${min} to ${max}, creating count array of size ${range}`,
    step: steps.length + 1,
  })

  // Count occurrences
  for (let i = 0; i < array.length; i++) {
    count[array[i] - min]++
    steps.push({
      array: [...array],
      active: [i],
      description: `Counting element ${array[i]} at index ${i}`,
      step: steps.length + 1,
    })
  }

  steps.push({
    array: [...array],
    description: "Count array created, now calculating cumulative counts...",
    step: steps.length + 1,
  })

  // Calculate cumulative counts
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1]
  }

  steps.push({
    array: [...array],
    description: "Building output array from right to left...",
    step: steps.length + 1,
  })

  // Build output array
  for (let i = array.length - 1; i >= 0; i--) {
    const value = array[i]
    const position = count[value - min] - 1
    output[position] = value
    count[value - min]--

    steps.push({
      array: [...output],
      active: [position],
      description: `Placing ${value} at position ${position}`,
      step: steps.length + 1,
    })
  }

  // Copy output array back to original
  for (let i = 0; i < array.length; i++) {
    array[i] = output[i]
  }

  steps.push({
    array: [...array],
    sorted: Array.from({ length: array.length }, (_, i) => i),
    description: "Array is now sorted!",
    step: steps.length + 1,
  })

  return {
    steps,
    comparisons,
    swaps,
    timeComplexity: "O(n + k)",
    spaceComplexity: "O(k)",
    description:
      "Counting Sort counts the occurrences of each element and uses this information to place elements in sorted order.",
  }
}

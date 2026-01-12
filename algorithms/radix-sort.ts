import type { AlgorithmStep, AlgorithmResult } from "@/lib/types"

export function radixSortSteps(arr: number[]): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const array = [...arr]
  const comparisons = 0
  const swaps = 0

  function getMax(arr: number[]): number {
    return Math.max(...arr)
  }

  function countingSort(arr: number[], exp: number) {
    const n = arr.length
    const output = new Array(n)
    const count = new Array(10).fill(0)

    steps.push({
      array: [...arr],
      description: `Sorting by digit at position ${exp} (${exp === 1 ? "units" : exp === 10 ? "tens" : exp === 100 ? "hundreds" : "higher"})`,
      step: steps.length + 1,
    })

    // Count occurrences of each digit
    for (let i = 0; i < n; i++) {
      const digit = Math.floor(arr[i] / exp) % 10
      count[digit]++

      steps.push({
        array: [...arr],
        active: [i],
        description: `Element ${arr[i]} has digit ${digit} at position ${exp}`,
        step: steps.length + 1,
      })
    }

    // Calculate cumulative counts
    for (let i = 1; i < 10; i++) {
      count[i] += count[i - 1]
    }

    // Build output array
    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % 10
      output[count[digit] - 1] = arr[i]
      count[digit]--

      steps.push({
        array: [...output],
        active: [count[digit]],
        description: `Placing ${arr[i]} based on digit ${digit}`,
        step: steps.length + 1,
      })
    }

    // Copy output array back to original
    for (let i = 0; i < n; i++) {
      arr[i] = output[i]
    }

    steps.push({
      array: [...arr],
      description: `Completed sorting by digit at position ${exp}`,
      step: steps.length + 1,
    })
  }

  const max = getMax(array)

  steps.push({
    array: [...array],
    description: `Maximum element: ${max}, starting radix sort...`,
    step: steps.length + 1,
  })

  // Do counting sort for every digit
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    countingSort(array, exp)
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
    timeComplexity: "O(nk)",
    spaceComplexity: "O(n + k)",
    description: "Radix Sort sorts numbers by processing individual digits from least to most significant digit.",
  }
}

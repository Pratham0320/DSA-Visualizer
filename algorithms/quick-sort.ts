import type { AlgorithmStep, AlgorithmResult } from "@/lib/types"

export function quickSortSteps(arr: number[]): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const array = [...arr]
  let comparisons = 0
  let swaps = 0

  function partition(low: number, high: number): number {
    const pivot = array[high]
    let i = low - 1

    steps.push({
      array: [...array],
      pivot: [high],
      description: `Choosing pivot: ${pivot} at index ${high}`,
      step: steps.length + 1,
    })

    for (let j = low; j < high; j++) {
      comparisons++

      steps.push({
        array: [...array],
        comparing: [j, high],
        pivot: [high],
        description: `Comparing ${array[j]} with pivot ${pivot}`,
        step: steps.length + 1,
      })

      if (array[j] < pivot) {
        i++
        if (i !== j) {
          ;[array[i], array[j]] = [array[j], array[i]]
          swaps++

          steps.push({
            array: [...array],
            swapping: [i, j],
            pivot: [high],
            description: `Swapping ${array[j]} and ${array[i]}`,
            step: steps.length + 1,
          })
        }
      }
    }

    if (i + 1 !== high) {
      ;[array[i + 1], array[high]] = [array[high], array[i + 1]]
      swaps++

      steps.push({
        array: [...array],
        swapping: [i + 1, high],
        description: `Placing pivot ${pivot} in correct position`,
        step: steps.length + 1,
      })
    }

    return i + 1
  }

  function quickSort(low: number, high: number) {
    if (low < high) {
      steps.push({
        array: [...array],
        comparing: [low, high],
        description: `Sorting subarray from ${low} to ${high}`,
        step: steps.length + 1,
      })

      const pi = partition(low, high)

      steps.push({
        array: [...array],
        active: [pi],
        description: `Pivot placed at position ${pi}`,
        step: steps.length + 1,
      })

      quickSort(low, pi - 1)
      quickSort(pi + 1, high)
    }
  }

  quickSort(0, array.length - 1)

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
    timeComplexity: "O(n log n) avg, O(n²) worst",
    spaceComplexity: "O(log n)",
    description:
      "Quick Sort picks a pivot element and partitions the array around it, then recursively sorts the subarrays.",
  }
}

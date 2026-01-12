import type { AlgorithmResult, AlgorithmStep } from "@/lib/types"
import { copyArray, swap } from "@/lib/utils/array-helpers"

export function selectionSort(inputArray: number[]): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const arr = copyArray(inputArray)
  const n = arr.length
  let comparisons = 0
  let swaps = 0

  steps.push({
    array: copyArray(arr),
    description: "Starting Selection Sort - we'll find the minimum element and place it at the beginning",
  })

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i

    steps.push({
      array: copyArray(arr),
      current: i,
      description: `Pass ${i + 1}: Looking for the minimum element from position ${i} onwards`,
    })

    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: copyArray(arr),
        comparing: [minIndex, j],
        current: i,
        description: `Comparing current minimum ${arr[minIndex]} with ${arr[j]}`,
      })
      comparisons++

      if (arr[j] < arr[minIndex]) {
        minIndex = j
        steps.push({
          array: copyArray(arr),
          current: i,
          description: `Found new minimum: ${arr[j]} at position ${j}`,
        })
      }
    }

    if (minIndex !== i) {
      steps.push({
        array: copyArray(arr),
        swapping: [i, minIndex],
        description: `Swapping ${arr[i]} at position ${i} with minimum ${arr[minIndex]} at position ${minIndex}`,
      })

      swap(arr, i, minIndex)
      swaps++
    }

    steps.push({
      array: copyArray(arr),
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      description: `Position ${i} now contains ${arr[i]} - its final value`,
    })
  }

  steps.push({
    array: copyArray(arr),
    sorted: Array.from({ length: n }, (_, idx) => idx),
    description: "Selection Sort complete! All elements are in their final positions",
    completed: true,
  })

  return {
    steps,
    comparisons,
    swaps,
    timeComplexity: {
      best: "O(n²)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
  }
}

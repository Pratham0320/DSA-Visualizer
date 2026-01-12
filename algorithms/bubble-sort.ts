import type { AlgorithmResult, AlgorithmStep } from "@/lib/types"
import { copyArray, swap } from "@/lib/utils/array-helpers"

export function bubbleSort(inputArray: number[]): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const arr = copyArray(inputArray)
  const n = arr.length
  let comparisons = 0
  let swaps = 0

  // Initial state
  steps.push({
    array: copyArray(arr),
    description: "Starting Bubble Sort - we'll compare adjacent elements and swap if needed",
  })

  for (let i = 0; i < n - 1; i++) {
    let swapped = false

    for (let j = 0; j < n - i - 1; j++) {
      // Comparing step
      steps.push({
        array: copyArray(arr),
        comparing: [j, j + 1],
        description: `Comparing elements at positions ${j} and ${j + 1}: ${arr[j]} and ${arr[j + 1]}`,
      })
      comparisons++

      if (arr[j] > arr[j + 1]) {
        // Swapping step
        steps.push({
          array: copyArray(arr),
          swapping: [j, j + 1],
          description: `${arr[j]} > ${arr[j + 1]}, swapping them`,
        })

        swap(arr, j, j + 1)
        swaps++
        swapped = true

        // After swap step
        steps.push({
          array: copyArray(arr),
          description: `Swapped! Array is now: [${arr.join(", ")}]`,
        })
      } else {
        steps.push({
          array: copyArray(arr),
          description: `${arr[j]} ≤ ${arr[j + 1]}, no swap needed`,
        })
      }
    }

    // Mark the last element as sorted
    const sortedIndices = Array.from({ length: i + 1 }, (_, idx) => n - 1 - idx)
    steps.push({
      array: copyArray(arr),
      sorted: sortedIndices,
      description: `Pass ${i + 1} complete. Element at position ${n - 1 - i} is now in its final position`,
    })

    if (!swapped) {
      steps.push({
        array: copyArray(arr),
        sorted: Array.from({ length: n }, (_, idx) => idx),
        description: "No swaps made in this pass - array is fully sorted!",
        completed: true,
      })
      break
    }
  }

  // Final step
  if (steps[steps.length - 1]?.completed !== true) {
    steps.push({
      array: copyArray(arr),
      sorted: Array.from({ length: n }, (_, idx) => idx),
      description: "Bubble Sort complete! All elements are in their final positions",
      completed: true,
    })
  }

  return {
    steps,
    comparisons,
    swaps,
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
  }
}

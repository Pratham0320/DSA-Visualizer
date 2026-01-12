import type { AlgorithmResult, AlgorithmStep } from "@/lib/types"
import { copyArray } from "@/lib/utils/array-helpers"

export function insertionSort(inputArray: number[]): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const arr = copyArray(inputArray)
  const n = arr.length
  let comparisons = 0
  let swaps = 0

  steps.push({
    array: copyArray(arr),
    sorted: [0],
    description: "Starting Insertion Sort - first element is considered sorted",
  })

  for (let i = 1; i < n; i++) {
    const key = arr[i]
    let j = i - 1

    steps.push({
      array: copyArray(arr),
      current: i,
      sorted: Array.from({ length: i }, (_, idx) => idx),
      description: `Inserting ${key} into the sorted portion`,
    })

    while (j >= 0 && arr[j] > key) {
      steps.push({
        array: copyArray(arr),
        comparing: [j, i],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        description: `${arr[j]} > ${key}, shifting ${arr[j]} to the right`,
      })
      comparisons++

      arr[j + 1] = arr[j]
      swaps++

      steps.push({
        array: copyArray(arr),
        sorted: Array.from({ length: i }, (_, idx) => idx),
        description: `Shifted ${arr[j]} to position ${j + 1}`,
      })

      j--
    }

    if (j >= 0) {
      steps.push({
        array: copyArray(arr),
        comparing: [j, i],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        description: `${arr[j]} ≤ ${key}, found the correct position`,
      })
      comparisons++
    }

    arr[j + 1] = key

    steps.push({
      array: copyArray(arr),
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      description: `Inserted ${key} at position ${j + 1}`,
    })
  }

  steps.push({
    array: copyArray(arr),
    sorted: Array.from({ length: n }, (_, idx) => idx),
    description: "Insertion Sort complete! All elements are in their final positions",
    completed: true,
  })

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

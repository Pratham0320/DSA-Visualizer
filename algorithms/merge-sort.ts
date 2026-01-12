import type { AlgorithmStep, AlgorithmResult } from "@/lib/types"

export function mergeSortSteps(arr: number[]): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const array = [...arr]
  let comparisons = 0
  let swaps = 0

  function merge(left: number, mid: number, right: number) {
    const leftArr = array.slice(left, mid + 1)
    const rightArr = array.slice(mid + 1, right + 1)

    let i = 0,
      j = 0,
      k = left

    // Add step showing the subarrays being merged
    steps.push({
      array: [...array],
      comparing: [left, right],
      description: `Merging subarrays [${left}..${mid}] and [${mid + 1}..${right}]`,
      step: steps.length + 1,
    })

    while (i < leftArr.length && j < rightArr.length) {
      comparisons++

      steps.push({
        array: [...array],
        comparing: [left + i, mid + 1 + j],
        description: `Comparing ${leftArr[i]} and ${rightArr[j]}`,
        step: steps.length + 1,
      })

      if (leftArr[i] <= rightArr[j]) {
        array[k] = leftArr[i]
        i++
      } else {
        array[k] = rightArr[j]
        j++
        swaps++
      }

      steps.push({
        array: [...array],
        active: [k],
        description: `Placed ${array[k]} at position ${k}`,
        step: steps.length + 1,
      })

      k++
    }

    while (i < leftArr.length) {
      array[k] = leftArr[i]
      steps.push({
        array: [...array],
        active: [k],
        description: `Copying remaining element ${leftArr[i]}`,
        step: steps.length + 1,
      })
      i++
      k++
    }

    while (j < rightArr.length) {
      array[k] = rightArr[j]
      steps.push({
        array: [...array],
        active: [k],
        description: `Copying remaining element ${rightArr[j]}`,
        step: steps.length + 1,
      })
      j++
      k++
    }
  }

  function mergeSort(left: number, right: number) {
    if (left < right) {
      const mid = Math.floor((left + right) / 2)

      steps.push({
        array: [...array],
        comparing: [left, right],
        description: `Dividing array from ${left} to ${right}`,
        step: steps.length + 1,
      })

      mergeSort(left, mid)
      mergeSort(mid + 1, right)
      merge(left, mid, right)
    }
  }

  mergeSort(0, array.length - 1)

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
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    description: "Merge Sort divides the array into halves, sorts them recursively, and merges them back together.",
  }
}

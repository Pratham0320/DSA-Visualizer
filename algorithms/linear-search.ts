import type { SearchResult, SearchStep } from "@/lib/types"
import { copyArray } from "@/lib/utils/array-helpers"

export function linearSearch(inputArray: number[], target: number): SearchResult {
  const steps: SearchStep[] = []
  const arr = copyArray(inputArray)
  let comparisons = 0

  steps.push({
    array: copyArray(arr),
    target,
    description: `Starting Linear Search for target value: ${target}`,
  })

  for (let i = 0; i < arr.length; i++) {
    steps.push({
      array: copyArray(arr),
      target,
      current: i,
      description: `Checking element at position ${i}: ${arr[i]}`,
    })
    comparisons++

    if (arr[i] === target) {
      steps.push({
        array: copyArray(arr),
        target,
        current: i,
        found: true,
        description: `Found target ${target} at position ${i}!`,
      })

      return {
        steps,
        comparisons,
        found: true,
        index: i,
      }
    } else {
      steps.push({
        array: copyArray(arr),
        target,
        description: `${arr[i]} ≠ ${target}, continue searching...`,
      })
    }
  }

  steps.push({
    array: copyArray(arr),
    target,
    found: false,
    description: `Target ${target} not found in the array`,
  })

  return {
    steps,
    comparisons,
    found: false,
    index: -1,
  }
}

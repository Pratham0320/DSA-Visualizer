import type { SearchResult, SearchStep } from "@/lib/types"
import { copyArray } from "@/lib/utils/array-helpers"

export function binarySearch(inputArray: number[], target: number): SearchResult {
  const steps: SearchStep[] = []
  const arr = copyArray(inputArray)
  let comparisons = 0
  let left = 0
  let right = arr.length - 1

  steps.push({
    array: copyArray(arr),
    target,
    left,
    right,
    description: `Starting Binary Search for target: ${target}. Array must be sorted!`,
  })

  while (left <= right) {
    const mid = Math.floor((left + right) / 2)

    steps.push({
      array: copyArray(arr),
      target,
      left,
      right,
      mid,
      description: `Checking middle element at position ${mid}: ${arr[mid]}`,
    })
    comparisons++

    if (arr[mid] === target) {
      steps.push({
        array: copyArray(arr),
        target,
        left,
        right,
        mid,
        found: true,
        description: `Found target ${target} at position ${mid}!`,
      })

      return {
        steps,
        comparisons,
        found: true,
        index: mid,
      }
    } else if (arr[mid] < target) {
      steps.push({
        array: copyArray(arr),
        target,
        left,
        right,
        mid,
        description: `${arr[mid]} < ${target}, search in the right half`,
      })
      left = mid + 1
    } else {
      steps.push({
        array: copyArray(arr),
        target,
        left,
        right,
        mid,
        description: `${arr[mid]} > ${target}, search in the left half`,
      })
      right = mid - 1
    }

    steps.push({
      array: copyArray(arr),
      target,
      left,
      right,
      description: `New search range: [${left}, ${right}]`,
    })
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

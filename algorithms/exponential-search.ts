import type { AlgorithmStep, AlgorithmResult } from "@/lib/types"

export function exponentialSearchSteps(arr: number[], target: number): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const array = [...arr]
  let comparisons = 0
  const n = array.length

  steps.push({
    array: [...array],
    description: `Exponential Search for ${target}. First find range, then binary search.`,
    step: steps.length + 1,
  })

  // If target is at first position
  comparisons++
  if (array[0] === target) {
    steps.push({
      array: [...array],
      found: [0],
      description: `Found ${target} at position 0!`,
      step: steps.length + 1,
    })

    return {
      steps,
      comparisons,
      swaps: 0,
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      description: "Exponential Search finds a range where the element might exist, then performs binary search.",
      found: true,
      foundIndex: 0,
    }
  }

  // Find range for binary search by repeated doubling
  let bound = 1
  while (bound < n && array[bound] <= target) {
    comparisons++

    steps.push({
      array: [...array],
      comparing: [bound],
      description: `Checking bound at position ${bound}: ${array[bound]} <= ${target}`,
      step: steps.length + 1,
    })

    bound *= 2
  }

  const left = Math.floor(bound / 2)
  const right = Math.min(bound, n - 1)

  steps.push({
    array: [...array],
    comparing: [left, right],
    description: `Range found: [${left}, ${right}]. Now performing binary search.`,
    step: steps.length + 1,
  })

  // Binary search in the found range
  let low = left
  let high = right

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    comparisons++

    steps.push({
      array: [...array],
      comparing: [mid],
      description: `Binary search: checking middle element ${array[mid]} at position ${mid}`,
      step: steps.length + 1,
    })

    if (array[mid] === target) {
      steps.push({
        array: [...array],
        found: [mid],
        description: `Found ${target} at position ${mid}!`,
        step: steps.length + 1,
      })

      return {
        steps,
        comparisons,
        swaps: 0,
        timeComplexity: "O(log n)",
        spaceComplexity: "O(1)",
        description: "Exponential Search finds a range where the element might exist, then performs binary search.",
        found: true,
        foundIndex: mid,
      }
    }

    if (array[mid] < target) {
      low = mid + 1
      steps.push({
        array: [...array],
        comparing: [mid],
        description: `${array[mid]} < ${target}, searching right half`,
        step: steps.length + 1,
      })
    } else {
      high = mid - 1
      steps.push({
        array: [...array],
        comparing: [mid],
        description: `${array[mid]} > ${target}, searching left half`,
        step: steps.length + 1,
      })
    }
  }

  steps.push({
    array: [...array],
    description: `Element ${target} not found`,
    step: steps.length + 1,
  })

  return {
    steps,
    comparisons,
    swaps: 0,
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    description: "Exponential Search finds a range where the element might exist, then performs binary search.",
    found: false,
    foundIndex: -1,
  }
}

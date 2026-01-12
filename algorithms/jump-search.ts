import type { AlgorithmStep, AlgorithmResult } from "@/lib/types"

export function jumpSearchSteps(arr: number[], target: number): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const array = [...arr]
  let comparisons = 0
  const n = array.length
  let step = Math.floor(Math.sqrt(n))
  let prev = 0

  steps.push({
    array: [...array],
    description: `Jump Search for ${target}. Jump size: ${step}`,
    step: steps.length + 1,
  })

  // Jump through the array
  while (array[Math.min(step, n) - 1] < target) {
    comparisons++

    steps.push({
      array: [...array],
      comparing: [Math.min(step, n) - 1],
      description: `Checking if ${array[Math.min(step, n) - 1]} < ${target} at position ${Math.min(step, n) - 1}`,
      step: steps.length + 1,
    })

    prev = step
    step += Math.floor(Math.sqrt(n))

    if (prev >= n) {
      steps.push({
        array: [...array],
        description: `Element ${target} not found - exceeded array bounds`,
        step: steps.length + 1,
      })

      return {
        steps,
        comparisons,
        swaps: 0,
        timeComplexity: "O(√n)",
        spaceComplexity: "O(1)",
        description: "Jump Search jumps ahead by fixed steps, then performs linear search in the identified block.",
        found: false,
        foundIndex: -1,
      }
    }
  }

  steps.push({
    array: [...array],
    comparing: [prev, Math.min(step, n) - 1],
    description: `Target might be between positions ${prev} and ${Math.min(step, n) - 1}`,
    step: steps.length + 1,
  })

  // Linear search in the identified block
  while (array[prev] < target) {
    comparisons++

    steps.push({
      array: [...array],
      comparing: [prev],
      description: `Linear search: checking ${array[prev]} at position ${prev}`,
      step: steps.length + 1,
    })

    prev++

    if (prev === Math.min(step, n)) {
      steps.push({
        array: [...array],
        description: `Element ${target} not found in the block`,
        step: steps.length + 1,
      })

      return {
        steps,
        comparisons,
        swaps: 0,
        timeComplexity: "O(√n)",
        spaceComplexity: "O(1)",
        description: "Jump Search jumps ahead by fixed steps, then performs linear search in the identified block.",
        found: false,
        foundIndex: -1,
      }
    }
  }

  comparisons++
  if (array[prev] === target) {
    steps.push({
      array: [...array],
      found: [prev],
      description: `Found ${target} at position ${prev}!`,
      step: steps.length + 1,
    })

    return {
      steps,
      comparisons,
      swaps: 0,
      timeComplexity: "O(√n)",
      spaceComplexity: "O(1)",
      description: "Jump Search jumps ahead by fixed steps, then performs linear search in the identified block.",
      found: true,
      foundIndex: prev,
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
    timeComplexity: "O(√n)",
    spaceComplexity: "O(1)",
    description: "Jump Search jumps ahead by fixed steps, then performs linear search in the identified block.",
    found: false,
    foundIndex: -1,
  }
}

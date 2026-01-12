import type { AlgorithmStep, AlgorithmResult } from "@/lib/types"

export function interpolationSearchSteps(arr: number[], target: number): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const array = [...arr]
  let comparisons = 0
  let low = 0
  let high = array.length - 1

  steps.push({
    array: [...array],
    description: `Interpolation Search for ${target}. Works best with uniformly distributed data.`,
    step: steps.length + 1,
  })

  while (low <= high && target >= array[low] && target <= array[high]) {
    if (low === high) {
      comparisons++

      steps.push({
        array: [...array],
        comparing: [low],
        description: `Checking single element at position ${low}`,
        step: steps.length + 1,
      })

      if (array[low] === target) {
        steps.push({
          array: [...array],
          found: [low],
          description: `Found ${target} at position ${low}!`,
          step: steps.length + 1,
        })

        return {
          steps,
          comparisons,
          swaps: 0,
          timeComplexity: "O(log log n) avg, O(n) worst",
          spaceComplexity: "O(1)",
          description: "Interpolation Search estimates the position of the target based on the value distribution.",
          found: true,
          foundIndex: low,
        }
      }
      break
    }

    // Calculate interpolated position
    const pos = low + Math.floor(((target - array[low]) / (array[high] - array[low])) * (high - low))

    steps.push({
      array: [...array],
      comparing: [low, high, pos],
      description: `Interpolating position: ${pos} based on values at ${low} (${array[low]}) and ${high} (${array[high]})`,
      step: steps.length + 1,
    })

    comparisons++

    if (array[pos] === target) {
      steps.push({
        array: [...array],
        found: [pos],
        description: `Found ${target} at interpolated position ${pos}!`,
        step: steps.length + 1,
      })

      return {
        steps,
        comparisons,
        swaps: 0,
        timeComplexity: "O(log log n) avg, O(n) worst",
        spaceComplexity: "O(1)",
        description: "Interpolation Search estimates the position of the target based on the value distribution.",
        found: true,
        foundIndex: pos,
      }
    }

    if (array[pos] < target) {
      low = pos + 1
      steps.push({
        array: [...array],
        comparing: [pos],
        description: `${array[pos]} < ${target}, searching right half from position ${low}`,
        step: steps.length + 1,
      })
    } else {
      high = pos - 1
      steps.push({
        array: [...array],
        comparing: [pos],
        description: `${array[pos]} > ${target}, searching left half up to position ${high}`,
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
    timeComplexity: "O(log log n) avg, O(n) worst",
    spaceComplexity: "O(1)",
    description: "Interpolation Search estimates the position of the target based on the value distribution.",
    found: false,
    foundIndex: -1,
  }
}

import type { AlgorithmStep, AlgorithmResult } from "@/lib/types"

export function heapSortSteps(arr: number[]): AlgorithmResult {
  const steps: AlgorithmStep[] = []
  const array = [...arr]
  let comparisons = 0
  let swaps = 0
  const n = array.length

  function heapify(n: number, i: number) {
    let largest = i
    const left = 2 * i + 1
    const right = 2 * i + 2

    steps.push({
      array: [...array],
      comparing: [i],
      description: `Heapifying at index ${i}`,
      step: steps.length + 1,
    })

    if (left < n) {
      comparisons++
      steps.push({
        array: [...array],
        comparing: [left, largest],
        description: `Comparing left child ${array[left]} with ${array[largest]}`,
        step: steps.length + 1,
      })

      if (array[left] > array[largest]) {
        largest = left
      }
    }

    if (right < n) {
      comparisons++
      steps.push({
        array: [...array],
        comparing: [right, largest],
        description: `Comparing right child ${array[right]} with ${array[largest]}`,
        step: steps.length + 1,
      })

      if (array[right] > array[largest]) {
        largest = right
      }
    }

    if (largest !== i) {
      ;[array[i], array[largest]] = [array[largest], array[i]]
      swaps++

      steps.push({
        array: [...array],
        swapping: [i, largest],
        description: `Swapping ${array[largest]} and ${array[i]} to maintain heap property`,
        step: steps.length + 1,
      })

      heapify(n, largest)
    }
  }

  // Build max heap
  steps.push({
    array: [...array],
    description: "Building max heap...",
    step: steps.length + 1,
  })

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i)
  }

  steps.push({
    array: [...array],
    description: "Max heap built! Now extracting elements...",
    step: steps.length + 1,
  })

  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    ;[array[0], array[i]] = [array[i], array[0]]
    swaps++

    steps.push({
      array: [...array],
      swapping: [0, i],
      sorted: Array.from({ length: n - i }, (_, idx) => n - 1 - idx),
      description: `Moving max element ${array[i]} to sorted position`,
      step: steps.length + 1,
    })

    heapify(i, 0)
  }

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
    spaceComplexity: "O(1)",
    description: "Heap Sort builds a max heap from the array, then repeatedly extracts the maximum element.",
  }
}

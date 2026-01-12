import type { DataStructureStep, DataStructureResult, DataStructureNode } from "@/lib/types"

export function heapOperations(
  operations: Array<{ type: "insert" | "extract-max" | "extract-min" | "heapify"; value?: number }>,
  heapType: "max" | "min" = "max",
): DataStructureResult {
  const steps: DataStructureStep[] = []
  const heap: number[] = []
  let operationCount = 0

  steps.push({
    nodes: [],
    operation: "insert",
    description: `${heapType === "max" ? "Max" : "Min"} Heap initialized - complete binary tree with heap property`,
    step: steps.length + 1,
  })

  function getNodes(): DataStructureNode[] {
    return heap.map((value, index) => ({
      id: `heap-${index}`,
      value,
      x: 400 + ((index % 4) - 1.5) * 100,
      y: 50 + Math.floor(index / 4) * 80,
      level: Math.floor(Math.log2(index + 1)),
    }))
  }

  function heapifyUp(index: number) {
    if (index === 0) return

    const parentIndex = Math.floor((index - 1) / 2)
    const shouldSwap = heapType === "max" ? heap[index] > heap[parentIndex] : heap[index] < heap[parentIndex]

    if (shouldSwap) {
      steps.push({
        nodes: getNodes(),
        operation: "heapify",
        activeNodes: [`heap-${index}`, `heap-${parentIndex}`],
        description: `Heapify up: swapping ${heap[index]} with parent ${heap[parentIndex]}`,
        step: steps.length + 1,
      })[(heap[index], heap[parentIndex])] = [heap[parentIndex], heap[index]]
      heapifyUp(parentIndex)
    }
  }

  function heapifyDown(index: number) {
    const leftChild = 2 * index + 1
    const rightChild = 2 * index + 2
    let targetIndex = index

    if (leftChild < heap.length) {
      const shouldSwapLeft =
        heapType === "max" ? heap[leftChild] > heap[targetIndex] : heap[leftChild] < heap[targetIndex]

      if (shouldSwapLeft) {
        targetIndex = leftChild
      }
    }

    if (rightChild < heap.length) {
      const shouldSwapRight =
        heapType === "max" ? heap[rightChild] > heap[targetIndex] : heap[rightChild] < heap[targetIndex]

      if (shouldSwapRight) {
        targetIndex = rightChild
      }
    }

    if (targetIndex !== index) {
      steps.push({
        nodes: getNodes(),
        operation: "heapify",
        activeNodes: [`heap-${index}`, `heap-${targetIndex}`],
        description: `Heapify down: swapping ${heap[index]} with ${heap[targetIndex]}`,
        step: steps.length + 1,
      })[(heap[index], heap[targetIndex])] = [heap[targetIndex], heap[index]]
      heapifyDown(targetIndex)
    }
  }

  function insertValue(value: number) {
    heap.push(value)
    const insertIndex = heap.length - 1

    steps.push({
      nodes: getNodes(),
      operation: "insert",
      activeNodes: [`heap-${insertIndex}`],
      description: `Insert ${value} at end of heap`,
      step: steps.length + 1,
    })

    heapifyUp(insertIndex)

    steps.push({
      nodes: getNodes(),
      operation: "insert",
      description: `Insertion complete - heap property maintained`,
      step: steps.length + 1,
    })
  }

  function extractRoot() {
    if (heap.length === 0) {
      steps.push({
        nodes: [],
        operation: heapType === "max" ? "extract-max" : "extract-min",
        description: `Cannot extract - heap is empty`,
        step: steps.length + 1,
      })
      return
    }

    const root = heap[0]

    steps.push({
      nodes: getNodes(),
      operation: heapType === "max" ? "extract-max" : "extract-min",
      highlightedNodes: ["heap-0"],
      description: `Extract ${heapType === "max" ? "maximum" : "minimum"}: ${root}`,
      step: steps.length + 1,
    })

    if (heap.length === 1) {
      heap.pop()
      steps.push({
        nodes: getNodes(),
        operation: heapType === "max" ? "extract-max" : "extract-min",
        description: `Heap is now empty`,
        step: steps.length + 1,
      })
      return
    }

    // Move last element to root
    heap[0] = heap.pop()!

    steps.push({
      nodes: getNodes(),
      operation: heapType === "max" ? "extract-max" : "extract-min",
      activeNodes: ["heap-0"],
      description: `Move last element to root, now heapify down`,
      step: steps.length + 1,
    })

    heapifyDown(0)

    steps.push({
      nodes: getNodes(),
      operation: heapType === "max" ? "extract-max" : "extract-min",
      description: `Extraction complete - heap property restored`,
      step: steps.length + 1,
    })
  }

  operations.forEach((op) => {
    operationCount++

    if (op.type === "insert" && op.value !== undefined) {
      insertValue(op.value)
    } else if (op.type === "extract-max" || op.type === "extract-min") {
      extractRoot()
    } else if (op.type === "heapify") {
      steps.push({
        nodes: getNodes(),
        operation: "heapify",
        description: "Heapify operation - maintaining heap property",
        step: steps.length + 1,
      })
    }
  })

  return {
    steps,
    operations: operationCount,
    timeComplexity: "O(log n) insert/extract, O(n) build",
    spaceComplexity: "O(n)",
    description: `${heapType === "max" ? "Max" : "Min"} Heap: Complete binary tree with efficient priority queue operations.`,
    success: true,
  }
}

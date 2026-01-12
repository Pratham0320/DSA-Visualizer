import type { DataStructureStep, DataStructureResult, QueueItem } from "@/lib/types"

export function queueOperations(
  operations: Array<{ type: "enqueue" | "dequeue" | "front"; value?: number }>,
): DataStructureResult {
  const steps: DataStructureStep[] = []
  const queue: QueueItem[] = []
  let operationCount = 0
  let frontIndex = 0

  steps.push({
    nodes: [],
    operation: "insert",
    description: "Queue initialized - FIFO (First In, First Out) structure",
    step: steps.length + 1,
  })

  operations.forEach((op, index) => {
    operationCount++

    if (op.type === "enqueue" && op.value !== undefined) {
      const newItem: QueueItem = {
        id: `queue-${Date.now()}-${index}`,
        value: op.value,
        index: queue.length,
      }

      queue.push(newItem)

      steps.push({
        nodes: queue.map((item, idx) => ({
          id: item.id,
          value: item.value,
          x: idx * 80,
          y: 0,
        })),
        operation: "enqueue",
        activeNodes: [newItem.id],
        description: `Enqueue ${op.value} - added to rear of queue`,
        step: steps.length + 1,
      })
    } else if (op.type === "dequeue") {
      if (queue.length === 0) {
        steps.push({
          nodes: [],
          operation: "dequeue",
          description: "Cannot dequeue - queue is empty (underflow)",
          step: steps.length + 1,
        })
      } else {
        const dequeuedItem = queue.shift()!
        frontIndex++

        steps.push({
          nodes: queue.map((item, idx) => ({
            id: item.id,
            value: item.value,
            x: idx * 80,
            y: 0,
          })),
          operation: "dequeue",
          highlightedNodes: [dequeuedItem.id],
          description: `Dequeue ${dequeuedItem.value} - removed from front of queue`,
          step: steps.length + 1,
        })
      }
    } else if (op.type === "front") {
      if (queue.length === 0) {
        steps.push({
          nodes: [],
          operation: "search",
          description: "Cannot peek front - queue is empty",
          step: steps.length + 1,
        })
      } else {
        const frontItem = queue[0]

        steps.push({
          nodes: queue.map((item, idx) => ({
            id: item.id,
            value: item.value,
            x: idx * 80,
            y: 0,
          })),
          operation: "search",
          currentNode: frontItem.id,
          description: `Front element: ${frontItem.value}`,
          step: steps.length + 1,
        })
      }
    }
  })

  return {
    steps,
    operations: operationCount,
    timeComplexity: "O(1)",
    spaceComplexity: "O(n)",
    description: "Queue operations: Enqueue and Dequeue both operate in constant time at opposite ends.",
    success: true,
  }
}

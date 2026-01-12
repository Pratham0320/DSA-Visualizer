import type { DataStructureStep, DataStructureResult, StackItem } from "@/lib/types"

export function stackOperations(
  operations: Array<{ type: "push" | "pop" | "peek"; value?: number }>,
): DataStructureResult {
  const steps: DataStructureStep[] = []
  const stack: StackItem[] = []
  let operationCount = 0

  steps.push({
    nodes: [],
    operation: "insert",
    description: "Stack initialized - LIFO (Last In, First Out) structure",
    step: steps.length + 1,
  })

  operations.forEach((op, index) => {
    operationCount++

    if (op.type === "push" && op.value !== undefined) {
      const newItem: StackItem = {
        id: `stack-${Date.now()}-${index}`,
        value: op.value,
        index: stack.length,
      }

      stack.push(newItem)

      steps.push({
        nodes: stack.map((item) => ({
          id: item.id,
          value: item.value,
          y: item.index * 60,
          x: 0,
        })),
        operation: "push",
        activeNodes: [newItem.id],
        description: `Push ${op.value} onto stack - added to top`,
        step: steps.length + 1,
      })
    } else if (op.type === "pop") {
      if (stack.length === 0) {
        steps.push({
          nodes: [],
          operation: "pop",
          description: "Cannot pop - stack is empty (underflow)",
          step: steps.length + 1,
        })
      } else {
        const poppedItem = stack.pop()!

        steps.push({
          nodes: stack.map((item) => ({
            id: item.id,
            value: item.value,
            y: item.index * 60,
            x: 0,
          })),
          operation: "pop",
          highlightedNodes: [poppedItem.id],
          description: `Pop ${poppedItem.value} from stack - removed from top`,
          step: steps.length + 1,
        })
      }
    } else if (op.type === "peek") {
      if (stack.length === 0) {
        steps.push({
          nodes: [],
          operation: "search",
          description: "Cannot peek - stack is empty",
          step: steps.length + 1,
        })
      } else {
        const topItem = stack[stack.length - 1]

        steps.push({
          nodes: stack.map((item) => ({
            id: item.id,
            value: item.value,
            y: item.index * 60,
            x: 0,
          })),
          operation: "search",
          currentNode: topItem.id,
          description: `Peek at top element: ${topItem.value}`,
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
    description: "Stack operations: Push and Pop both operate in constant time at the top of the stack.",
    success: true,
  }
}

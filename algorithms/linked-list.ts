import type { DataStructureStep, DataStructureResult, DataStructureNode } from "@/lib/types"

export function linkedListOperations(
  operations: Array<{ type: "insert-head" | "insert-tail" | "delete" | "search"; value: number }>,
): DataStructureResult {
  const steps: DataStructureStep[] = []
  const nodes: DataStructureNode[] = []
  let operationCount = 0
  let nodeIdCounter = 0

  steps.push({
    nodes: [],
    operation: "insert",
    description: "Linked List initialized - dynamic linear data structure",
    step: steps.length + 1,
  })

  operations.forEach((op) => {
    operationCount++

    if (op.type === "insert-head") {
      const newNodeId = `node-${nodeIdCounter++}`
      const newNode: DataStructureNode = {
        id: newNodeId,
        value: op.value,
        next: nodes.length > 0 ? nodes[0].id : undefined,
        x: 0,
        y: 0,
      }

      if (nodes.length > 0) {
        nodes[0].x = 120
      }

      nodes.unshift(newNode)

      // Update positions
      nodes.forEach((node, index) => {
        node.x = index * 120
      })

      steps.push({
        nodes: [...nodes],
        operation: "insert",
        activeNodes: [newNodeId],
        description: `Insert ${op.value} at head - new first node`,
        step: steps.length + 1,
      })
    } else if (op.type === "insert-tail") {
      const newNodeId = `node-${nodeIdCounter++}`
      const newNode: DataStructureNode = {
        id: newNodeId,
        value: op.value,
        x: nodes.length * 120,
        y: 0,
      }

      if (nodes.length > 0) {
        nodes[nodes.length - 1].next = newNodeId
      }

      nodes.push(newNode)

      steps.push({
        nodes: [...nodes],
        operation: "insert",
        activeNodes: [newNodeId],
        description: `Insert ${op.value} at tail - new last node`,
        step: steps.length + 1,
      })
    } else if (op.type === "delete") {
      const nodeIndex = nodes.findIndex((node) => node.value === op.value)

      if (nodeIndex === -1) {
        steps.push({
          nodes: [...nodes],
          operation: "delete",
          description: `Value ${op.value} not found in list`,
          step: steps.length + 1,
        })
      } else {
        const nodeToDelete = nodes[nodeIndex]

        steps.push({
          nodes: [...nodes],
          operation: "delete",
          highlightedNodes: [nodeToDelete.id],
          description: `Found ${op.value} - preparing to delete`,
          step: steps.length + 1,
        })

        // Update links
        if (nodeIndex > 0) {
          nodes[nodeIndex - 1].next = nodeToDelete.next
        }

        nodes.splice(nodeIndex, 1)

        // Update positions
        nodes.forEach((node, index) => {
          node.x = index * 120
        })

        steps.push({
          nodes: [...nodes],
          operation: "delete",
          description: `Deleted ${op.value} and updated links`,
          step: steps.length + 1,
        })
      }
    } else if (op.type === "search") {
      let found = false

      for (let i = 0; i < nodes.length; i++) {
        steps.push({
          nodes: [...nodes],
          operation: "search",
          currentNode: nodes[i].id,
          description: `Searching: checking node with value ${nodes[i].value}`,
          step: steps.length + 1,
        })

        if (nodes[i].value === op.value) {
          steps.push({
            nodes: [...nodes],
            operation: "search",
            highlightedNodes: [nodes[i].id],
            description: `Found ${op.value} at position ${i}!`,
            step: steps.length + 1,
          })
          found = true
          break
        }
      }

      if (!found) {
        steps.push({
          nodes: [...nodes],
          operation: "search",
          description: `Value ${op.value} not found in list`,
          step: steps.length + 1,
        })
      }
    }
  })

  return {
    steps,
    operations: operationCount,
    timeComplexity: "O(n) search/delete, O(1) insert",
    spaceComplexity: "O(n)",
    description: "Linked List: Dynamic structure with efficient insertion but linear search time.",
    success: true,
  }
}

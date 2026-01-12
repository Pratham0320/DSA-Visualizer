import type { DataStructureStep, DataStructureResult, DataStructureNode } from "@/lib/types"

export function bstOperations(
  operations: Array<{ type: "insert" | "delete" | "search"; value: number }>,
): DataStructureResult {
  const steps: DataStructureStep[] = []
  const nodes: DataStructureNode[] = []
  let operationCount = 0
  let nodeIdCounter = 0

  steps.push({
    nodes: [],
    operation: "insert",
    description: "Binary Search Tree initialized - left child < parent < right child",
    step: steps.length + 1,
  })

  function findNode(value: number): DataStructureNode | undefined {
    return nodes.find((node) => node.value === value)
  }

  function insertNode(value: number) {
    const newNodeId = `bst-node-${nodeIdCounter++}`

    if (nodes.length === 0) {
      const rootNode: DataStructureNode = {
        id: newNodeId,
        value,
        x: 400,
        y: 50,
        level: 0,
      }
      nodes.push(rootNode)

      steps.push({
        nodes: [...nodes],
        operation: "insert",
        activeNodes: [newNodeId],
        description: `Insert ${value} as root node`,
        step: steps.length + 1,
      })
      return
    }

    let current = nodes[0]
    let level = 0

    while (true) {
      steps.push({
        nodes: [...nodes],
        operation: "insert",
        currentNode: current.id,
        description: `Comparing ${value} with ${current.value}`,
        step: steps.length + 1,
      })

      if (value < current.value) {
        if (!current.left) {
          const newNode: DataStructureNode = {
            id: newNodeId,
            value,
            parent: current.id,
            x: current.x! - Math.pow(2, 4 - level) * 25,
            y: current.y! + 80,
            level: level + 1,
          }
          current.left = newNodeId
          nodes.push(newNode)

          steps.push({
            nodes: [...nodes],
            operation: "insert",
            activeNodes: [newNodeId],
            description: `Insert ${value} as left child of ${current.value}`,
            step: steps.length + 1,
          })
          break
        } else {
          current = nodes.find((n) => n.id === current.left)!
          level++
        }
      } else if (value > current.value) {
        if (!current.right) {
          const newNode: DataStructureNode = {
            id: newNodeId,
            value,
            parent: current.id,
            x: current.x! + Math.pow(2, 4 - level) * 25,
            y: current.y! + 80,
            level: level + 1,
          }
          current.right = newNodeId
          nodes.push(newNode)

          steps.push({
            nodes: [...nodes],
            operation: "insert",
            activeNodes: [newNodeId],
            description: `Insert ${value} as right child of ${current.value}`,
            step: steps.length + 1,
          })
          break
        } else {
          current = nodes.find((n) => n.id === current.right)!
          level++
        }
      } else {
        steps.push({
          nodes: [...nodes],
          operation: "insert",
          currentNode: current.id,
          description: `Value ${value} already exists in BST`,
          step: steps.length + 1,
        })
        break
      }
    }
  }

  function searchNode(value: number) {
    if (nodes.length === 0) {
      steps.push({
        nodes: [],
        operation: "search",
        description: `Cannot search - BST is empty`,
        step: steps.length + 1,
      })
      return
    }

    let current = nodes[0]

    while (current) {
      steps.push({
        nodes: [...nodes],
        operation: "search",
        currentNode: current.id,
        description: `Searching: comparing ${value} with ${current.value}`,
        step: steps.length + 1,
      })

      if (value === current.value) {
        steps.push({
          nodes: [...nodes],
          operation: "search",
          highlightedNodes: [current.id],
          description: `Found ${value}!`,
          step: steps.length + 1,
        })
        return
      } else if (value < current.value) {
        if (current.left) {
          current = nodes.find((n) => n.id === current.left)!
        } else {
          break
        }
      } else {
        if (current.right) {
          current = nodes.find((n) => n.id === current.right)!
        } else {
          break
        }
      }
    }

    steps.push({
      nodes: [...nodes],
      operation: "search",
      description: `Value ${value} not found in BST`,
      step: steps.length + 1,
    })
  }

  function deleteNode(value: number) {
    const nodeToDelete = findNode(value)
    if (!nodeToDelete) {
      steps.push({
        nodes: [...nodes],
        operation: "delete",
        description: `Value ${value} not found - cannot delete`,
        step: steps.length + 1,
      })
      return
    }

    steps.push({
      nodes: [...nodes],
      operation: "delete",
      highlightedNodes: [nodeToDelete.id],
      description: `Found ${value} - preparing to delete`,
      step: steps.length + 1,
    })

    // Simple deletion - remove node and update references
    const nodeIndex = nodes.findIndex((n) => n.id === nodeToDelete.id)
    nodes.splice(nodeIndex, 1)

    // Update parent references
    nodes.forEach((node) => {
      if (node.left === nodeToDelete.id) {
        node.left = undefined
      }
      if (node.right === nodeToDelete.id) {
        node.right = undefined
      }
    })

    steps.push({
      nodes: [...nodes],
      operation: "delete",
      description: `Deleted ${value} from BST`,
      step: steps.length + 1,
    })
  }

  operations.forEach((op) => {
    operationCount++

    if (op.type === "insert") {
      insertNode(op.value)
    } else if (op.type === "search") {
      searchNode(op.value)
    } else if (op.type === "delete") {
      deleteNode(op.value)
    }
  })

  return {
    steps,
    operations: operationCount,
    timeComplexity: "O(log n) avg, O(n) worst",
    spaceComplexity: "O(n)",
    description: "Binary Search Tree: Maintains sorted order with efficient search, insert, and delete operations.",
    success: true,
  }
}

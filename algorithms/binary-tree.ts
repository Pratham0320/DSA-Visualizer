import type { DataStructureStep, DataStructureResult, DataStructureNode } from "@/lib/types"

export function binaryTreeOperations(
  operations: Array<{ type: "insert" | "inorder" | "preorder" | "postorder"; value?: number }>,
): DataStructureResult {
  const steps: DataStructureStep[] = []
  const nodes: DataStructureNode[] = []
  let operationCount = 0
  let nodeIdCounter = 0

  steps.push({
    nodes: [],
    operation: "insert",
    description: "Binary Tree initialized - hierarchical structure with at most 2 children per node",
    step: steps.length + 1,
  })

  function insertNode(value: number) {
    const newNodeId = `tree-node-${nodeIdCounter++}`

    if (nodes.length === 0) {
      // Root node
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

    // Find position for new node (level-order insertion)
    const queue = [nodes[0]]
    let inserted = false

    while (queue.length > 0 && !inserted) {
      const current = queue.shift()!

      steps.push({
        nodes: [...nodes],
        operation: "insert",
        currentNode: current.id,
        description: `Checking node ${current.value} for available child position`,
        step: steps.length + 1,
      })

      if (!current.left) {
        const newNode: DataStructureNode = {
          id: newNodeId,
          value,
          parent: current.id,
          x: current.x! - 100,
          y: current.y! + 80,
          level: (current.level || 0) + 1,
        }
        current.left = newNodeId
        nodes.push(newNode)
        inserted = true

        steps.push({
          nodes: [...nodes],
          operation: "insert",
          activeNodes: [newNodeId],
          description: `Insert ${value} as left child of ${current.value}`,
          step: steps.length + 1,
        })
      } else if (!current.right) {
        const newNode: DataStructureNode = {
          id: newNodeId,
          value,
          parent: current.id,
          x: current.x! + 100,
          y: current.y! + 80,
          level: (current.level || 0) + 1,
        }
        current.right = newNodeId
        nodes.push(newNode)
        inserted = true

        steps.push({
          nodes: [...nodes],
          operation: "insert",
          activeNodes: [newNodeId],
          description: `Insert ${value} as right child of ${current.value}`,
          step: steps.length + 1,
        })
      } else {
        // Both children exist, add to queue for next level
        const leftChild = nodes.find((n) => n.id === current.left)
        const rightChild = nodes.find((n) => n.id === current.right)
        if (leftChild) queue.push(leftChild)
        if (rightChild) queue.push(rightChild)
      }
    }
  }

  function inorderTraversal() {
    const traversalOrder: string[] = []

    function inorder(nodeId: string) {
      const node = nodes.find((n) => n.id === nodeId)
      if (!node) return

      if (node.left) {
        inorder(node.left)
      }

      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        currentNode: nodeId,
        description: `Inorder: Visit node ${node.value}`,
        step: steps.length + 1,
      })
      traversalOrder.push(nodeId)

      if (node.right) {
        inorder(node.right)
      }
    }

    if (nodes.length > 0) {
      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        description: "Starting Inorder Traversal (Left → Root → Right)",
        step: steps.length + 1,
      })
      inorder(nodes[0].id)

      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        highlightedNodes: traversalOrder,
        description: `Inorder traversal complete: ${traversalOrder.map((id) => nodes.find((n) => n.id === id)?.value).join(" → ")}`,
        step: steps.length + 1,
      })
    }
  }

  function preorderTraversal() {
    const traversalOrder: string[] = []

    function preorder(nodeId: string) {
      const node = nodes.find((n) => n.id === nodeId)
      if (!node) return

      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        currentNode: nodeId,
        description: `Preorder: Visit node ${node.value}`,
        step: steps.length + 1,
      })
      traversalOrder.push(nodeId)

      if (node.left) {
        preorder(node.left)
      }

      if (node.right) {
        preorder(node.right)
      }
    }

    if (nodes.length > 0) {
      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        description: "Starting Preorder Traversal (Root → Left → Right)",
        step: steps.length + 1,
      })
      preorder(nodes[0].id)

      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        highlightedNodes: traversalOrder,
        description: `Preorder traversal complete: ${traversalOrder.map((id) => nodes.find((n) => n.id === id)?.value).join(" → ")}`,
        step: steps.length + 1,
      })
    }
  }

  function postorderTraversal() {
    const traversalOrder: string[] = []

    function postorder(nodeId: string) {
      const node = nodes.find((n) => n.id === nodeId)
      if (!node) return

      if (node.left) {
        postorder(node.left)
      }

      if (node.right) {
        postorder(node.right)
      }

      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        currentNode: nodeId,
        description: `Postorder: Visit node ${node.value}`,
        step: steps.length + 1,
      })
      traversalOrder.push(nodeId)
    }

    if (nodes.length > 0) {
      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        description: "Starting Postorder Traversal (Left → Right → Root)",
        step: steps.length + 1,
      })
      postorder(nodes[0].id)

      steps.push({
        nodes: [...nodes],
        operation: "traverse",
        highlightedNodes: traversalOrder,
        description: `Postorder traversal complete: ${traversalOrder.map((id) => nodes.find((n) => n.id === id)?.value).join(" → ")}`,
        step: steps.length + 1,
      })
    }
  }

  operations.forEach((op) => {
    operationCount++

    if (op.type === "insert" && op.value !== undefined) {
      insertNode(op.value)
    } else if (op.type === "inorder") {
      inorderTraversal()
    } else if (op.type === "preorder") {
      preorderTraversal()
    } else if (op.type === "postorder") {
      postorderTraversal()
    }
  })

  return {
    steps,
    operations: operationCount,
    timeComplexity: "O(n) traversal, O(log n) avg insert",
    spaceComplexity: "O(n)",
    description: "Binary Tree: Hierarchical structure with efficient insertion and multiple traversal methods.",
    success: true,
  }
}

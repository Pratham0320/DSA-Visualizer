import type { GraphStep, GraphResult, GraphNode, GraphEdge } from "@/lib/types"

export function bfsTraversal(nodes: GraphNode[], edges: GraphEdge[], startNodeId: string): GraphResult {
  const steps: GraphStep[] = []
  const visited = new Set<string>()
  const queue: string[] = [startNodeId]
  const traversalOrder: string[] = []

  // Create adjacency list
  const adjacencyList: Record<string, string[]> = {}
  nodes.forEach((node) => {
    adjacencyList[node.id] = []
  })
  edges.forEach((edge) => {
    adjacencyList[edge.from].push(edge.to)
    adjacencyList[edge.to].push(edge.from) // Assuming undirected graph
  })

  steps.push({
    nodes: nodes.map((node) => ({ ...node, visited: false })),
    edges,
    currentNode: startNodeId,
    visitedNodes: [],
    queue: [startNodeId],
    description: `BFS started from node ${startNodeId}`,
    step: steps.length + 1,
  })

  while (queue.length > 0) {
    const currentNodeId = queue.shift()!

    if (visited.has(currentNodeId)) continue

    visited.add(currentNodeId)
    traversalOrder.push(currentNodeId)

    steps.push({
      nodes: nodes.map((node) => ({
        ...node,
        visited: visited.has(node.id),
      })),
      edges,
      currentNode: currentNodeId,
      visitedNodes: Array.from(visited),
      queue: [...queue],
      description: `Visit node ${currentNodeId}`,
      step: steps.length + 1,
    })

    // Add unvisited neighbors to queue
    const neighbors = adjacencyList[currentNodeId] || []
    neighbors.forEach((neighborId) => {
      if (!visited.has(neighborId) && !queue.includes(neighborId)) {
        queue.push(neighborId)

        steps.push({
          nodes: nodes.map((node) => ({
            ...node,
            visited: visited.has(node.id),
          })),
          edges,
          currentNode: currentNodeId,
          visitedNodes: Array.from(visited),
          queue: [...queue],
          description: `Add neighbor ${neighborId} to queue`,
          step: steps.length + 1,
        })
      }
    })
  }

  steps.push({
    nodes: nodes.map((node) => ({
      ...node,
      visited: visited.has(node.id),
    })),
    edges,
    visitedNodes: Array.from(visited),
    queue: [],
    description: `BFS complete! Traversal order: ${traversalOrder.join(" → ")}`,
    step: steps.length + 1,
  })

  return {
    steps,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    description: "Breadth-First Search explores nodes level by level using a queue.",
    traversalOrder,
  }
}

export function dfsTraversal(nodes: GraphNode[], edges: GraphEdge[], startNodeId: string): GraphResult {
  const steps: GraphStep[] = []
  const visited = new Set<string>()
  const stack: string[] = [startNodeId]
  const traversalOrder: string[] = []

  // Create adjacency list
  const adjacencyList: Record<string, string[]> = {}
  nodes.forEach((node) => {
    adjacencyList[node.id] = []
  })
  edges.forEach((edge) => {
    adjacencyList[edge.from].push(edge.to)
    adjacencyList[edge.to].push(edge.from) // Assuming undirected graph
  })

  steps.push({
    nodes: nodes.map((node) => ({ ...node, visited: false })),
    edges,
    currentNode: startNodeId,
    visitedNodes: [],
    stack: [startNodeId],
    description: `DFS started from node ${startNodeId}`,
    step: steps.length + 1,
  })

  while (stack.length > 0) {
    const currentNodeId = stack.pop()!

    if (visited.has(currentNodeId)) continue

    visited.add(currentNodeId)
    traversalOrder.push(currentNodeId)

    steps.push({
      nodes: nodes.map((node) => ({
        ...node,
        visited: visited.has(node.id),
      })),
      edges,
      currentNode: currentNodeId,
      visitedNodes: Array.from(visited),
      stack: [...stack],
      description: `Visit node ${currentNodeId}`,
      step: steps.length + 1,
    })

    // Add unvisited neighbors to stack (in reverse order for consistent traversal)
    const neighbors = adjacencyList[currentNodeId] || []
    neighbors.reverse().forEach((neighborId) => {
      if (!visited.has(neighborId)) {
        stack.push(neighborId)

        steps.push({
          nodes: nodes.map((node) => ({
            ...node,
            visited: visited.has(node.id),
          })),
          edges,
          currentNode: currentNodeId,
          visitedNodes: Array.from(visited),
          stack: [...stack],
          description: `Add neighbor ${neighborId} to stack`,
          step: steps.length + 1,
        })
      }
    })
  }

  steps.push({
    nodes: nodes.map((node) => ({
      ...node,
      visited: visited.has(node.id),
    })),
    edges,
    visitedNodes: Array.from(visited),
    stack: [],
    description: `DFS complete! Traversal order: ${traversalOrder.join(" → ")}`,
    step: steps.length + 1,
  })

  return {
    steps,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    description: "Depth-First Search explores as far as possible along each branch using a stack.",
    traversalOrder,
  }
}

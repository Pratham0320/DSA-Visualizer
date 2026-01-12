export interface AlgorithmStep {
  array: number[]
  comparing?: number[]
  swapping?: number[]
  sorted?: number[]
  current?: number
  pivot?: number[]
  left?: number
  right?: number
  active?: number[]
  found?: number[]
  description: string
  completed?: boolean
  step: number
}

export interface AlgorithmResult {
  steps: AlgorithmStep[]
  comparisons: number
  swaps: number
  timeComplexity: string
  spaceComplexity: string
  description: string
  found?: boolean
  foundIndex?: number
}

export interface SearchStep {
  array: number[]
  target: number
  current?: number
  left?: number
  right?: number
  mid?: number
  found?: boolean
  description: string
}

export interface SearchResult {
  steps: SearchStep[]
  comparisons: number
  found: boolean
  index: number
}

export interface DataStructureNode {
  id: string
  value: number
  next?: string
  prev?: string
  left?: string
  right?: string
  parent?: string
  x?: number
  y?: number
  level?: number
}

export interface DataStructureStep {
  nodes: DataStructureNode[]
  operation: "insert" | "delete" | "search" | "traverse" | "push" | "pop" | "enqueue" | "dequeue" | "heapify"
  activeNodes?: string[]
  highlightedNodes?: string[]
  currentNode?: string
  description: string
  step: number
}

export interface DataStructureResult {
  steps: DataStructureStep[]
  operations: number
  timeComplexity: string
  spaceComplexity: string
  description: string
  success?: boolean
  result?: any
}

export interface StackItem {
  id: string
  value: number
  index: number
}

export interface QueueItem {
  id: string
  value: number
  index: number
}

export interface GraphNode {
  id: string
  value: number
  x: number
  y: number
  visited?: boolean
  distance?: number
}

export interface GraphEdge {
  from: string
  to: string
  weight?: number
}

export interface GraphStep {
  nodes: GraphNode[]
  edges: GraphEdge[]
  currentNode?: string
  visitedNodes: string[]
  queue?: string[]
  stack?: string[]
  description: string
  step: number
}

export interface GraphResult {
  steps: GraphStep[]
  timeComplexity: string
  spaceComplexity: string
  description: string
  traversalOrder: string[]
}

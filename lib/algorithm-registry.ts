import { bubbleSort } from "@/algorithms/bubble-sort"
import { selectionSort } from "@/algorithms/selection-sort"
import { insertionSort } from "@/algorithms/insertion-sort"
import { linearSearch } from "@/algorithms/linear-search"
import { binarySearch } from "@/algorithms/binary-search"
import { mergeSortSteps } from "@/algorithms/merge-sort"
import { quickSortSteps } from "@/algorithms/quick-sort"
import { heapSortSteps } from "@/algorithms/heap-sort"
import { countingSortSteps } from "@/algorithms/counting-sort"
import { radixSortSteps } from "@/algorithms/radix-sort"
import { jumpSearchSteps } from "@/algorithms/jump-search"
import { interpolationSearchSteps } from "@/algorithms/interpolation-search"
import { exponentialSearchSteps } from "@/algorithms/exponential-search"
import { stackOperations } from "@/algorithms/stack"
import { queueOperations } from "@/algorithms/queue"
import { linkedListOperations } from "@/algorithms/linked-list"
import { binaryTreeOperations } from "@/algorithms/binary-tree"
import { bstOperations } from "@/algorithms/binary-search-tree"
import { heapOperations } from "@/algorithms/heap"
import { bfsTraversal, dfsTraversal } from "@/algorithms/graph-traversal"

export interface AlgorithmInfo {
  id: string
  name: string
  category: "sorting" | "searching" | "data-structure"
  description: string
  timeComplexity: {
    best: string
    average: string
    worst: string
  }
  spaceComplexity: string
  implementation: (arr: number[], ...args: any[]) => any
}

export const algorithms: Record<string, AlgorithmInfo> = {
  "bubble-sort": {
    id: "bubble-sort",
    name: "Bubble Sort",
    category: "sorting",
    description:
      "A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    implementation: bubbleSort,
  },
  "selection-sort": {
    id: "selection-sort",
    name: "Selection Sort",
    category: "sorting",
    description:
      "Sorts by repeatedly finding the minimum element from the unsorted portion and placing it at the beginning.",
    timeComplexity: {
      best: "O(n²)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    implementation: selectionSort,
  },
  "insertion-sort": {
    id: "insertion-sort",
    name: "Insertion Sort",
    category: "sorting",
    description:
      "Builds the final sorted array one item at a time by inserting each element into its correct position.",
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    implementation: insertionSort,
  },
  "merge-sort": {
    id: "merge-sort",
    name: "Merge Sort",
    category: "sorting",
    description:
      "A divide-and-conquer algorithm that divides the array into halves, sorts them recursively, and merges them back together.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    spaceComplexity: "O(n)",
    implementation: mergeSortSteps,
  },
  "quick-sort": {
    id: "quick-sort",
    name: "Quick Sort",
    category: "sorting",
    description:
      "A divide-and-conquer algorithm that picks a pivot element and partitions the array around it, then recursively sorts the subarrays.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(log n)",
    implementation: quickSortSteps,
  },
  "heap-sort": {
    id: "heap-sort",
    name: "Heap Sort",
    category: "sorting",
    description:
      "A comparison-based sorting algorithm that builds a max heap from the array, then repeatedly extracts the maximum element.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    spaceComplexity: "O(1)",
    implementation: heapSortSteps,
  },
  "counting-sort": {
    id: "counting-sort",
    name: "Counting Sort",
    category: "sorting",
    description:
      "A non-comparison sorting algorithm that counts the occurrences of each element and uses this information to place elements in sorted order.",
    timeComplexity: {
      best: "O(n + k)",
      average: "O(n + k)",
      worst: "O(n + k)",
    },
    spaceComplexity: "O(k)",
    implementation: countingSortSteps,
  },
  "radix-sort": {
    id: "radix-sort",
    name: "Radix Sort",
    category: "sorting",
    description:
      "A non-comparison sorting algorithm that sorts numbers by processing individual digits from least to most significant digit.",
    timeComplexity: {
      best: "O(nk)",
      average: "O(nk)",
      worst: "O(nk)",
    },
    spaceComplexity: "O(n + k)",
    implementation: radixSortSteps,
  },
  "linear-search": {
    id: "linear-search",
    name: "Linear Search",
    category: "searching",
    description: "Searches for a target value by checking each element in the array sequentially.",
    timeComplexity: {
      best: "O(1)",
      average: "O(n)",
      worst: "O(n)",
    },
    spaceComplexity: "O(1)",
    implementation: linearSearch,
  },
  "binary-search": {
    id: "binary-search",
    name: "Binary Search",
    category: "searching",
    description:
      "Efficiently searches a sorted array by repeatedly dividing the search interval in half and comparing the target with the middle element.",
    timeComplexity: {
      best: "O(1)",
      average: "O(log n)",
      worst: "O(log n)",
    },
    spaceComplexity: "O(1)",
    implementation: binarySearch,
  },
  "jump-search": {
    id: "jump-search",
    name: "Jump Search",
    category: "searching",
    description:
      "A searching algorithm that jumps ahead by fixed steps, then performs linear search in the identified block.",
    timeComplexity: {
      best: "O(1)",
      average: "O(√n)",
      worst: "O(√n)",
    },
    spaceComplexity: "O(1)",
    implementation: jumpSearchSteps,
  },
  "interpolation-search": {
    id: "interpolation-search",
    name: "Interpolation Search",
    category: "searching",
    description:
      "An improved binary search that estimates the position of the target based on the value distribution in uniformly distributed data.",
    timeComplexity: {
      best: "O(1)",
      average: "O(log log n)",
      worst: "O(n)",
    },
    spaceComplexity: "O(1)",
    implementation: interpolationSearchSteps,
  },
  "exponential-search": {
    id: "exponential-search",
    name: "Exponential Search",
    category: "searching",
    description:
      "A searching algorithm that finds a range where the element might exist by repeated doubling, then performs binary search.",
    timeComplexity: {
      best: "O(1)",
      average: "O(log n)",
      worst: "O(log n)",
    },
    spaceComplexity: "O(1)",
    implementation: exponentialSearchSteps,
  },
  stack: {
    id: "stack",
    name: "Stack (LIFO)",
    category: "data-structure",
    description:
      "A linear data structure that follows Last In First Out (LIFO) principle. Supports push, pop, and peek operations.",
    timeComplexity: {
      best: "O(1)",
      average: "O(1)",
      worst: "O(1)",
    },
    spaceComplexity: "O(n)",
    implementation: stackOperations,
  },
  queue: {
    id: "queue",
    name: "Queue (FIFO)",
    category: "data-structure",
    description:
      "A linear data structure that follows First In First Out (FIFO) principle. Supports enqueue, dequeue, and front operations.",
    timeComplexity: {
      best: "O(1)",
      average: "O(1)",
      worst: "O(1)",
    },
    spaceComplexity: "O(n)",
    implementation: queueOperations,
  },
  "linked-list": {
    id: "linked-list",
    name: "Linked List",
    category: "data-structure",
    description:
      "A dynamic linear data structure where elements are stored in nodes, each containing data and a reference to the next node.",
    timeComplexity: {
      best: "O(1) insert",
      average: "O(n) search",
      worst: "O(n) search",
    },
    spaceComplexity: "O(n)",
    implementation: linkedListOperations,
  },
  "binary-tree": {
    id: "binary-tree",
    name: "Binary Tree",
    category: "data-structure",
    description:
      "A hierarchical data structure where each node has at most two children. Supports various traversal methods.",
    timeComplexity: {
      best: "O(log n) insert",
      average: "O(n) traversal",
      worst: "O(n) traversal",
    },
    spaceComplexity: "O(n)",
    implementation: binaryTreeOperations,
  },
  "binary-search-tree": {
    id: "binary-search-tree",
    name: "Binary Search Tree",
    category: "data-structure",
    description:
      "A binary tree where left child < parent < right child. Provides efficient search, insert, and delete operations.",
    timeComplexity: {
      best: "O(log n)",
      average: "O(log n)",
      worst: "O(n)",
    },
    spaceComplexity: "O(n)",
    implementation: bstOperations,
  },
  heap: {
    id: "heap",
    name: "Heap (Priority Queue)",
    category: "data-structure",
    description:
      "A complete binary tree that satisfies the heap property. Efficient for priority queue operations and heap sort.",
    timeComplexity: {
      best: "O(log n) insert",
      average: "O(log n) extract",
      worst: "O(log n) extract",
    },
    spaceComplexity: "O(n)",
    implementation: (operations: any[]) => heapOperations(operations, "max"),
  },
  "graph-bfs": {
    id: "graph-bfs",
    name: "Graph BFS",
    category: "data-structure",
    description:
      "Breadth-First Search traversal of a graph, exploring nodes level by level using a queue data structure.",
    timeComplexity: {
      best: "O(V + E)",
      average: "O(V + E)",
      worst: "O(V + E)",
    },
    spaceComplexity: "O(V)",
    implementation: (nodes: any[], edges: any[], startNode: string) => bfsTraversal(nodes, edges, startNode),
  },
  "graph-dfs": {
    id: "graph-dfs",
    name: "Graph DFS",
    category: "data-structure",
    description:
      "Depth-First Search traversal of a graph, exploring as far as possible along each branch using a stack.",
    timeComplexity: {
      best: "O(V + E)",
      average: "O(V + E)",
      worst: "O(V + E)",
    },
    spaceComplexity: "O(V)",
    implementation: (nodes: any[], edges: any[], startNode: string) => dfsTraversal(nodes, edges, startNode),
  },
}

export function getAlgorithm(id: string): AlgorithmInfo | undefined {
  return algorithms[id]
}

export function getAlgorithmsByCategory(category: "sorting" | "searching" | "data-structure"): AlgorithmInfo[] {
  return Object.values(algorithms).filter((algo) => algo.category === category)
}

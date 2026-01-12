"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Play, Pause, SkipBack, SkipForward, Code, Eye } from "lucide-react"
import type { DataStructureStep } from "@/lib/types"

interface DataStructureVisualizerProps {
  steps: DataStructureStep[]
  currentStep: number
  type: "stack" | "queue" | "linked-list" | "binary-tree" | "bst" | "heap"
  onStepChange: (step: number) => void
  isPlaying: boolean
  onPlayPause: () => void
}

export function DataStructureVisualizer({
  steps,
  currentStep,
  type,
  onStepChange,
  isPlaying,
  onPlayPause,
}: DataStructureVisualizerProps) {
  const [displayStep, setDisplayStep] = useState<DataStructureStep | null>(null)
  const [showCode, setShowCode] = useState(false)

  useEffect(() => {
    if (steps.length > 0 && currentStep >= 0 && currentStep < steps.length) {
      setDisplayStep(steps[currentStep])
    }
  }, [steps, currentStep])

  const goToFirstStep = () => onStepChange(0)
  const goToPrevStep = () => onStepChange(Math.max(0, currentStep - 1))
  const goToNextStep = () => onStepChange(Math.min(steps.length - 1, currentStep + 1))
  const goToLastStep = () => onStepChange(steps.length - 1)

  const getCodeExample = () => {
    if (!displayStep) return ""

    const operation = displayStep.operation || "unknown"

    switch (type) {
      case "stack":
        switch (operation) {
          case "push":
            return `// Push operation
stack.push(${displayStep.value || "value"});
// Time Complexity: O(1)
// Space Complexity: O(1)`
          case "pop":
            return `// Pop operation
let poppedValue = stack.pop();
// Time Complexity: O(1)
// Space Complexity: O(1)`
          case "peek":
            return `// Peek operation
let topValue = stack.peek();
// Time Complexity: O(1)
// Space Complexity: O(1)`
        }
        break
      case "queue":
        switch (operation) {
          case "enqueue":
            return `// Enqueue operation
queue.enqueue(${displayStep.value || "value"});
// Time Complexity: O(1)
// Space Complexity: O(1)`
          case "dequeue":
            return `// Dequeue operation
let dequeuedValue = queue.dequeue();
// Time Complexity: O(1)
// Space Complexity: O(1)`
          case "front":
            return `// Front operation
let frontValue = queue.front();
// Time Complexity: O(1)
// Space Complexity: O(1)`
        }
        break
      case "linked-list":
        switch (operation) {
          case "insert-head":
            return `// Insert at head
let newNode = new Node(${displayStep.value || "value"});
newNode.next = head;
head = newNode;
// Time Complexity: O(1)
// Space Complexity: O(1)`
          case "insert-tail":
            return `// Insert at tail
let newNode = new Node(${displayStep.value || "value"});
if (!head) head = newNode;
else {
  let current = head;
  while (current.next) current = current.next;
  current.next = newNode;
}
// Time Complexity: O(n)
// Space Complexity: O(1)`
          case "delete":
            return `// Delete node
if (head.data === ${displayStep.value || "value"}) {
  head = head.next;
} else {
  let current = head;
  while (current.next && current.next.data !== ${displayStep.value || "value"}) {
    current = current.next;
  }
  if (current.next) current.next = current.next.next;
}
// Time Complexity: O(n)
// Space Complexity: O(1)`
        }
        break
      case "binary-tree":
      case "bst":
        switch (operation) {
          case "insert":
            return `// Insert node
function insert(root, value) {
  if (!root) return new Node(${displayStep.value || "value"});
  if (value < root.data) root.left = insert(root.left, value);
  else root.right = insert(root.right, value);
  return root;
}
// Time Complexity: O(log n) average, O(n) worst
// Space Complexity: O(log n) average, O(n) worst`
          case "search":
            return `// Search node
function search(root, value) {
  if (!root || root.data === ${displayStep.value || "value"}) return root;
  if (value < root.data) return search(root.left, value);
  return search(root.right, value);
}
// Time Complexity: O(log n) average, O(n) worst
// Space Complexity: O(log n) average, O(n) worst`
        }
        break
    }
    return `// ${operation} operation\n// Implementation details...`
  }

  if (!displayStep) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-center h-96 bg-muted/20 rounded-lg border-2 border-dashed border-muted-foreground/25">
          <p className="text-muted-foreground">No visualization data available</p>
        </div>
      </div>
    )
  }

  const renderStackQueue = () => (
    <div
      className={`flex ${type === "stack" ? "flex-col-reverse" : "flex-row"} items-center justify-center space-y-2 p-8 min-h-80`}
    >
      {type === "stack" && (
        <div className="text-sm text-muted-foreground mb-4 flex items-center">
          <span className="mr-2">Top</span>
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-gray-400"></div>
        </div>
      )}

      <div
        className={`flex ${type === "stack" ? "flex-col-reverse" : "flex-row"} items-center ${type === "stack" ? "space-y-reverse space-y-1" : "space-x-2"}`}
      >
        <AnimatePresence>
          {displayStep.nodes.map((node, index) => (
            <motion.div
              key={node.id}
              initial={{
                opacity: 0,
                scale: 0.8,
                [type === "stack" ? "y" : "x"]: type === "stack" ? -20 : -20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                [type === "stack" ? "y" : "x"]: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                [type === "stack" ? "y" : "x"]: type === "stack" ? -20 : 20,
              }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`
                w-16 h-12 flex items-center justify-center rounded-lg border-2 font-semibold shadow-sm
                ${displayStep.activeNodes?.includes(node.id) ? "bg-blue-500 text-white border-blue-600 shadow-blue-200" : ""}
                ${displayStep.highlightedNodes?.includes(node.id) ? "bg-red-500 text-white border-red-600 shadow-red-200" : ""}
                ${displayStep.currentNode === node.id ? "bg-green-500 text-white border-green-600 shadow-green-200" : ""}
                ${
                  !displayStep.activeNodes?.includes(node.id) &&
                  !displayStep.highlightedNodes?.includes(node.id) &&
                  displayStep.currentNode !== node.id
                    ? "bg-white border-gray-300 shadow-gray-100"
                    : ""
                }
              `}
            >
              {node.value}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {type === "queue" && (
        <div className="flex justify-between w-full max-w-md text-sm text-muted-foreground mt-4">
          <div className="flex items-center">
            <div className="w-0 h-0 border-t-4 border-b-4 border-r-4 border-t-transparent border-b-transparent border-r-gray-400 mr-2"></div>
            <span>Front</span>
          </div>
          <div className="flex items-center">
            <span>Rear</span>
            <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-gray-400 ml-2"></div>
          </div>
        </div>
      )}
    </div>
  )

  const renderLinkedList = () => (
    <div className="flex items-center justify-center p-8 overflow-x-auto min-h-80">
      <div className="flex items-center space-x-1">
        <AnimatePresence>
          {displayStep.nodes.map((node, index) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: -50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.8 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center"
            >
              <div
                className={`
                  relative w-20 h-12 flex items-center justify-center rounded-lg border-2 font-semibold shadow-sm
                  ${displayStep.activeNodes?.includes(node.id) ? "bg-blue-500 text-white border-blue-600 shadow-blue-200" : ""}
                  ${displayStep.highlightedNodes?.includes(node.id) ? "bg-red-500 text-white border-red-600 shadow-red-200" : ""}
                  ${displayStep.currentNode === node.id ? "bg-green-500 text-white border-green-600 shadow-green-200" : ""}
                  ${
                    !displayStep.activeNodes?.includes(node.id) &&
                    !displayStep.highlightedNodes?.includes(node.id) &&
                    displayStep.currentNode !== node.id
                      ? "bg-white border-gray-300 shadow-gray-100"
                      : ""
                  }
                `}
              >
                <span className="text-sm">{node.value}</span>
                <div className="absolute right-1 top-1 w-2 h-2 border border-gray-400 rounded-sm bg-gray-100"></div>
              </div>
              {index < displayStep.nodes.length - 1 && (
                <motion.div
                  className="flex items-center mx-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: (index + 1) * 0.1 }}
                >
                  <div className="w-8 h-0.5 bg-gray-400"></div>
                  <div className="w-0 h-0 border-l-4 border-l-gray-400 border-t-2 border-b-2 border-t-transparent border-b-transparent"></div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {displayStep.nodes.length > 0 && (
          <motion.div
            className="ml-2 text-gray-400 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: displayStep.nodes.length * 0.1 }}
          >
            NULL
          </motion.div>
        )}
      </div>
    </div>
  )

  const renderTree = () => (
    <div className="relative w-full h-96 p-8">
      <svg className="absolute inset-0 w-full h-full">
        {displayStep.nodes.map((node) => {
          const edges = []
          if (node.left) {
            const leftChild = displayStep.nodes.find((n) => n.id === node.left)
            if (leftChild) {
              edges.push(
                <motion.line
                  key={`${node.id}-${leftChild.id}`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  x1={node.x}
                  y1={node.y! + 20}
                  x2={leftChild.x}
                  y2={leftChild.y! + 20}
                  stroke="#6b7280"
                  strokeWidth="2"
                />,
              )
            }
          }
          if (node.right) {
            const rightChild = displayStep.nodes.find((n) => n.id === node.right)
            if (rightChild) {
              edges.push(
                <motion.line
                  key={`${node.id}-${rightChild.id}`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  x1={node.x}
                  y1={node.y! + 20}
                  x2={rightChild.x}
                  y2={rightChild.y! + 20}
                  stroke="#6b7280"
                  strokeWidth="2"
                />,
              )
            }
          }
          return edges
        })}
      </svg>

      <AnimatePresence>
        {displayStep.nodes.map((node, index) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -20 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`
              absolute w-12 h-12 flex items-center justify-center rounded-full border-2 font-semibold text-sm shadow-lg
              ${displayStep.activeNodes?.includes(node.id) ? "bg-blue-500 text-white border-blue-600 shadow-blue-200" : ""}
              ${displayStep.highlightedNodes?.includes(node.id) ? "bg-red-500 text-white border-red-600 shadow-red-200" : ""}
              ${displayStep.currentNode === node.id ? "bg-green-500 text-white border-green-600 shadow-green-200" : ""}
              ${
                !displayStep.activeNodes?.includes(node.id) &&
                !displayStep.highlightedNodes?.includes(node.id) &&
                displayStep.currentNode !== node.id
                  ? "bg-white border-gray-300 shadow-gray-100"
                  : ""
              }
            `}
            style={{
              left: `${node.x! - 24}px`,
              top: `${node.y! - 24}px`,
            }}
          >
            {node.value}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )

  const renderVisualization = () => {
    switch (type) {
      case "stack":
      case "queue":
        return renderStackQueue()
      case "linked-list":
        return renderLinkedList()
      case "binary-tree":
      case "bst":
      case "heap":
        return renderTree()
      default:
        return <div>Unsupported visualization type</div>
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              {type.charAt(0).toUpperCase() + type.slice(1).replace("-", " ")} Visualization
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">
                Step {currentStep + 1} of {steps.length}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCode(!showCode)}
                className="flex items-center space-x-1"
              >
                {showCode ? <Eye className="w-4 h-4" /> : <Code className="w-4 h-4" />}
                <span>{showCode ? "Hide Code" : "Show Code"}</span>
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-white rounded-lg border shadow-sm min-h-96">{renderVisualization()}</div>

          <Separator className="my-4" />

          {/* Step Navigation Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={goToFirstStep} disabled={currentStep === 0}>
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={goToPrevStep} disabled={currentStep === 0}>
                ←
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onPlayPause}
                className="flex items-center space-x-1 bg-transparent"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? "Pause" : "Play"}</span>
              </Button>
              <Button variant="outline" size="sm" onClick={goToNextStep} disabled={currentStep === steps.length - 1}>
                →
              </Button>
              <Button variant="outline" size="sm" onClick={goToLastStep} disabled={currentStep === steps.length - 1}>
                <SkipForward className="w-4 h-4" />
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">
              {displayStep.operation && <span className="capitalize">{displayStep.operation.replace("-", " ")}</span>}
              {displayStep.value !== undefined && <span> ({displayStep.value})</span>}
            </div>
          </div>

          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm font-medium text-foreground">{displayStep.description}</p>
          </div>
        </CardContent>
      </Card>

      {showCode && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Code className="w-5 h-5" />
              <span>Code Implementation</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{getCodeExample()}</code>
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

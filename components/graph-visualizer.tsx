"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { GraphStep } from "@/lib/types"

interface GraphVisualizerProps {
  steps: GraphStep[]
  currentStep: number
}

export function GraphVisualizer({ steps, currentStep }: GraphVisualizerProps) {
  const [displayStep, setDisplayStep] = useState<GraphStep | null>(null)

  useEffect(() => {
    if (steps.length > 0 && currentStep >= 0 && currentStep < steps.length) {
      setDisplayStep(steps[currentStep])
    }
  }, [steps, currentStep])

  if (!displayStep) {
    return (
      <div className="flex items-center justify-center h-96 bg-muted/20 rounded-lg border-2 border-dashed border-muted-foreground/25">
        <p className="text-muted-foreground">No graph data available</p>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="bg-white rounded-lg border shadow-sm h-96 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full">
          {/* Render edges */}
          {displayStep.edges.map((edge, index) => {
            const fromNode = displayStep.nodes.find((n) => n.id === edge.from)
            const toNode = displayStep.nodes.find((n) => n.id === edge.to)

            if (!fromNode || !toNode) return null

            return (
              <line
                key={`${edge.from}-${edge.to}-${index}`}
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke="#6b7280"
                strokeWidth="2"
                className="transition-all duration-300"
              />
            )
          })}
        </svg>

        <AnimatePresence>
          {displayStep.nodes.map((node) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className={`
                absolute w-12 h-12 flex items-center justify-center rounded-full border-2 font-semibold text-sm
                transition-all duration-300
                ${node.visited ? "bg-green-500 text-white border-green-600" : "bg-white border-gray-300"}
                ${displayStep.currentNode === node.id ? "ring-4 ring-blue-300 bg-blue-500 text-white border-blue-600" : ""}
              `}
              style={{
                left: `${node.x - 24}px`,
                top: `${node.y - 24}px`,
              }}
            >
              {node.value}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-4 space-y-2">
        <div className="p-4 bg-muted/50 rounded-lg">
          <p className="text-sm font-medium text-foreground">
            Step {currentStep + 1}: {displayStep.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayStep.visitedNodes && displayStep.visitedNodes.length > 0 && (
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <h4 className="text-sm font-medium text-green-800 mb-2">Visited Nodes</h4>
              <div className="flex flex-wrap gap-1">
                {displayStep.visitedNodes.map((nodeId) => {
                  const node = displayStep.nodes.find((n) => n.id === nodeId)
                  return (
                    <span key={nodeId} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                      {node?.value}
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          {displayStep.queue && displayStep.queue.length > 0 && (
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="text-sm font-medium text-blue-800 mb-2">Queue (BFS)</h4>
              <div className="flex flex-wrap gap-1">
                {displayStep.queue.map((nodeId, index) => {
                  const node = displayStep.nodes.find((n) => n.id === nodeId)
                  return (
                    <span
                      key={`${nodeId}-${index}`}
                      className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium"
                    >
                      {node?.value}
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          {displayStep.stack && displayStep.stack.length > 0 && (
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="text-sm font-medium text-purple-800 mb-2">Stack (DFS)</h4>
              <div className="flex flex-wrap gap-1">
                {displayStep.stack.map((nodeId, index) => {
                  const node = displayStep.nodes.find((n) => n.id === nodeId)
                  return (
                    <span
                      key={`${nodeId}-${index}`}
                      className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-medium"
                    >
                      {node?.value}
                    </span>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

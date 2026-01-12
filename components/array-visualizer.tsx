"use client"

import { motion } from "framer-motion"
import type { AlgorithmStep, SearchStep } from "@/lib/types"

interface ArrayVisualizerProps {
  data: number[]
  step?: AlgorithmStep | SearchStep
  height?: number
  showIndices?: boolean
  showValues?: boolean
}

export function ArrayVisualizer({
  data,
  step,
  height = 200,
  showIndices = true,
  showValues = true,
}: ArrayVisualizerProps) {
  const maxValue = Math.max(...data)
  const minValue = Math.min(...data)
  const range = maxValue - minValue || 1

  const getBarColor = (index: number, value: number) => {
    let baseColor = "bg-primary/70"
    let glowColor = ""

    if (step) {
      if ("sorted" in step && step.sorted?.includes(index)) {
        baseColor = "bg-green-500"
        glowColor = "shadow-green-500/50"
      } else if ("comparing" in step && step.comparing?.includes(index)) {
        baseColor = "bg-yellow-500"
        glowColor = "shadow-yellow-500/50"
      } else if ("swapping" in step && step.swapping?.includes(index)) {
        baseColor = "bg-red-500 animate-pulse"
        glowColor = "shadow-red-500/50"
      } else if ("current" in step && step.current === index) {
        baseColor = "bg-blue-500"
        glowColor = "shadow-blue-500/50"
      } else if ("mid" in step && step.mid === index) {
        baseColor = "bg-purple-500"
        glowColor = "shadow-purple-500/50"
      } else if ("left" in step && step.left === index) {
        baseColor = "bg-orange-500"
        glowColor = "shadow-orange-500/50"
      } else if ("right" in step && step.right === index) {
        baseColor = "bg-orange-500"
        glowColor = "shadow-orange-500/50"
      } else if ("found" in step && step.found && "current" in step && step.current === index) {
        baseColor = "bg-green-500 animate-bounce"
        glowColor = "shadow-green-500/50"
      }
    }

    return `${baseColor} ${glowColor}`
  }

  const getBarHeight = (value: number) => {
    const normalizedHeight = ((value - minValue) / range) * height
    return Math.max(normalizedHeight, 20)
  }

  return (
    <div className="flex items-end justify-center gap-1 md:gap-2 overflow-x-auto p-4 min-h-[280px]">
      {data.map((value, index) => {
        const barHeight = getBarHeight(value)
        const colorClasses = getBarColor(index, value)

        return (
          <motion.div
            key={`${index}-${value}`}
            className="flex flex-col items-center gap-2"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <motion.div
              className={`${colorClasses} rounded-t transition-all duration-500 min-w-[24px] md:min-w-[32px] flex items-end justify-center text-white text-xs font-medium pb-1 shadow-lg`}
              style={{ height: `${barHeight}px` }}
              animate={{ height: `${barHeight}px` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {showValues && <span className="select-none">{value}</span>}
            </motion.div>
            {showIndices && (
              <div className="text-xs text-muted-foreground font-mono min-w-[24px] text-center">{index}</div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

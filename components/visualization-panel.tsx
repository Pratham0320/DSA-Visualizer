"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { getAlgorithm } from "@/lib/algorithm-registry"
import { generateRandomArray, generateSortedArray } from "@/lib/utils/array-helpers"
import { ArrayVisualizer } from "@/components/array-visualizer"
import { DataStructureVisualizer } from "@/components/data-structure-visualizer"
import { GraphVisualizer } from "@/components/graph-visualizer"
import { AlgorithmControls } from "@/components/algorithm-controls"
import { DataStructureControls } from "@/components/data-structure-controls"
import { AlgorithmStats } from "@/components/algorithm-stats"
import { AlgorithmLegend } from "@/components/algorithm-legend"
import type { AlgorithmResult, SearchResult, DataStructureResult } from "@/lib/types"

interface VisualizationPanelProps {
  selectedAlgorithm: string
}

export function VisualizationPanel({ selectedAlgorithm }: VisualizationPanelProps) {
  const [array, setArray] = useState<number[]>([64, 34, 25, 12, 22, 11, 90])
  const [arraySize, setArraySize] = useState(7)
  const [customInput, setCustomInput] = useState("64, 34, 25, 12, 22, 11, 90")
  const [target, setTarget] = useState(25)
  const [isRunning, setIsRunning] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [steps, setSteps] = useState<any[]>([])
  const [result, setResult] = useState<any>(null)
  const [speed, setSpeed] = useState(500)

  const algorithm = getAlgorithm(selectedAlgorithm)

  const [dataStructureOperations, setDataStructureOperations] = useState<any[]>([])

  // Reset when algorithm changes
  useEffect(() => {
    setIsRunning(false)
    setIsPlaying(false)
    setCurrentStep(0)
    setSteps([])
    setResult(null)
    setDataStructureOperations([])
  }, [selectedAlgorithm])

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying && isRunning && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1)
      }, speed)
      return () => clearTimeout(timer)
    } else if (isPlaying && currentStep >= steps.length - 1) {
      setIsPlaying(false)
    }
  }, [isPlaying, isRunning, currentStep, steps.length, speed])

  const generateRandomData = useCallback(() => {
    const newArray = generateRandomArray(arraySize, 1, 100)
    setArray(newArray)
    setCustomInput(newArray.join(", "))
    resetVisualization()
  }, [arraySize])

  const generateSortedData = useCallback(() => {
    const newArray = generateSortedArray(arraySize, 1, 100)
    setArray(newArray)
    setCustomInput(newArray.join(", "))
    resetVisualization()
  }, [arraySize])

  const handleCustomInput = () => {
    try {
      const newArray = customInput
        .split(",")
        .map((num) => Number.parseInt(num.trim()))
        .filter((num) => !isNaN(num))

      if (newArray.length > 0) {
        setArray(newArray)
        setArraySize(newArray.length)
        resetVisualization()
      }
    } catch (error) {
      console.error("Invalid input format")
    }
  }

  const resetVisualization = () => {
    setIsRunning(false)
    setIsPlaying(false)
    setCurrentStep(0)
    setSteps([])
    setResult(null)
  }

  const handleDataStructureOperations = (operations: any[]) => {
    if (!algorithm) return

    try {
      const algorithmResult = algorithm.implementation(operations) as DataStructureResult
      setSteps(algorithmResult.steps)
      setResult(algorithmResult)
      setCurrentStep(0)
      setIsRunning(true)
      setDataStructureOperations(operations)
    } catch (error) {
      console.error("Error running data structure operations:", error)
    }
  }

  const runAlgorithm = () => {
    if (!algorithm) return

    try {
      let algorithmResult
      if (algorithm.category === "searching") {
        algorithmResult = algorithm.implementation(array, target) as SearchResult
      } else if (algorithm.category === "data-structure") {
        // Data structures are handled by the DataStructureControls component
        return
      } else {
        algorithmResult = algorithm.implementation(array) as AlgorithmResult
      }

      setSteps(algorithmResult.steps)
      setResult(algorithmResult)
      setCurrentStep(0)
      setIsRunning(true)
    } catch (error) {
      console.error("Error running algorithm:", error)
    }
  }

  const stepForward = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const stepBackward = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleAutoPlay = () => {
    setIsPlaying(!isPlaying)
  }

  const currentStepData = steps[currentStep]
  const isCompleted = currentStepData && "completed" in currentStepData ? currentStepData.completed : false

  const getVisualizationType = () => {
    if (!algorithm) return "array"

    if (algorithm.category === "data-structure") {
      if (selectedAlgorithm.includes("graph")) return "graph"
      if (selectedAlgorithm.includes("stack")) return "stack"
      if (selectedAlgorithm.includes("queue")) return "queue"
      if (selectedAlgorithm.includes("linked-list")) return "linked-list"
      if (selectedAlgorithm.includes("binary-tree")) return "binary-tree"
      if (selectedAlgorithm.includes("bst")) return "bst"
      if (selectedAlgorithm.includes("heap")) return "heap"
    }

    return "array"
  }

  const renderVisualizer = () => {
    const vizType = getVisualizationType()

    if (vizType === "graph") {
      return <GraphVisualizer steps={steps} currentStep={currentStep} />
    } else if (vizType !== "array") {
      return (
        <DataStructureVisualizer
          steps={steps}
          currentStep={currentStep}
          type={vizType as any}
          onStepChange={setCurrentStep}
          isPlaying={isPlaying}
          onPlayPause={toggleAutoPlay}
        />
      )
    } else {
      return (
        <div className="bg-muted/30 rounded-lg">
          <ArrayVisualizer data={currentStepData?.array || array} step={currentStepData} height={220} />
        </div>
      )
    }
  }

  if (!algorithm) {
    return (
      <div className="flex-1 p-6 flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Algorithm not found</h3>
          <p className="text-muted-foreground">Please select a valid algorithm from the sidebar.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Algorithm Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  {algorithm.name}
                  <Badge variant="outline" className="capitalize">
                    {algorithm.category.replace("-", " ")}
                  </Badge>
                </CardTitle>
                <CardDescription className="mt-2">{algorithm.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="font-semibold mb-2">Time Complexity</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Best:</span>
                    <code className="bg-muted px-2 py-1 rounded text-xs">{algorithm.timeComplexity.best}</code>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Average:</span>
                    <code className="bg-muted px-2 py-1 rounded text-xs">{algorithm.timeComplexity.average}</code>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Worst:</span>
                    <code className="bg-muted px-2 py-1 rounded text-xs">{algorithm.timeComplexity.worst}</code>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Space Complexity</h4>
                <code className="bg-muted px-2 py-1 rounded text-sm">{algorithm.spaceComplexity}</code>
              </div>
            </div>
          </CardContent>
        </Card>

        {algorithm.category !== "data-structure" && (
          <Card>
            <CardHeader>
              <CardTitle>Input Configuration</CardTitle>
              <CardDescription>Configure the data for visualization</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="array-size">Array Size: {arraySize}</Label>
                  <Slider
                    id="array-size"
                    min={3}
                    max={20}
                    step={1}
                    value={[arraySize]}
                    onValueChange={(value) => setArraySize(value[0])}
                    className="w-full"
                  />
                </div>

                {algorithm.category === "searching" && (
                  <div className="space-y-2">
                    <Label htmlFor="target">Target Value</Label>
                    <Input
                      id="target"
                      type="number"
                      value={target}
                      onChange={(e) => setTarget(Number.parseInt(e.target.value) || 0)}
                      className="w-full"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="custom-input">Custom Input (comma-separated)</Label>
                <div className="flex gap-2">
                  <Input
                    id="custom-input"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="e.g., 64, 34, 25, 12, 22, 11, 90"
                    className="flex-1"
                  />
                  <Button onClick={handleCustomInput} variant="outline">
                    Apply
                  </Button>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={generateRandomData} variant="outline">
                  Random Data
                </Button>
                <Button onClick={generateSortedData} variant="outline">
                  Sorted Data
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Visualization */}
        <Card>
          <CardHeader>
            <CardTitle>Visualization</CardTitle>
            <CardDescription>
              {currentStepData?.description || "Configure operations and click 'Execute' to begin visualization"}
            </CardDescription>
          </CardHeader>
          <CardContent>{renderVisualizer()}</CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {algorithm.category === "data-structure" ? (
            <DataStructureControls onExecute={handleDataStructureOperations} type={getVisualizationType() as any} />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Controls</CardTitle>
              </CardHeader>
              <CardContent>
                <AlgorithmControls
                  isRunning={isRunning}
                  isPlaying={isPlaying}
                  currentStep={currentStep}
                  totalSteps={steps.length}
                  speed={speed}
                  onStart={runAlgorithm}
                  onPause={() => setIsPlaying(false)}
                  onReset={resetVisualization}
                  onStepForward={stepForward}
                  onStepBackward={stepBackward}
                  onSpeedChange={setSpeed}
                  onAutoPlay={toggleAutoPlay}
                />
              </CardContent>
            </Card>
          )}

          <AlgorithmLegend
            algorithmType={
              algorithm.category === "data-structure"
                ? "data-structure"
                : algorithm.category === "searching"
                  ? "searching"
                  : "sorting"
            }
          />
        </div>

        {/* Statistics */}
        {result && (
          <AlgorithmStats
            comparisons={"comparisons" in result ? result.comparisons : "operations" in result ? result.operations : 0}
            swaps={"swaps" in result ? result.swaps : 0}
            steps={steps.length}
            currentStep={currentStep + 1}
            isCompleted={isCompleted}
          />
        )}
      </div>
    </div>
  )
}

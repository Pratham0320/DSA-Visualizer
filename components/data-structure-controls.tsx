"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface DataStructureControlsProps {
  onExecute: (operations: any[]) => void
  type: "stack" | "queue" | "linked-list" | "binary-tree" | "bst" | "heap" | "graph"
}

export function DataStructureControls({ onExecute, type }: DataStructureControlsProps) {
  const [operations, setOperations] = useState<any[]>([])
  const [currentValue, setCurrentValue] = useState("")
  const [currentOperation, setCurrentOperation] = useState("")

  const getAvailableOperations = () => {
    switch (type) {
      case "stack":
        return [
          { value: "push", label: "Push" },
          { value: "pop", label: "Pop" },
          { value: "peek", label: "Peek" },
        ]
      case "queue":
        return [
          { value: "enqueue", label: "Enqueue" },
          { value: "dequeue", label: "Dequeue" },
          { value: "front", label: "Front" },
        ]
      case "linked-list":
        return [
          { value: "insert-head", label: "Insert at Head" },
          { value: "insert-tail", label: "Insert at Tail" },
          { value: "delete", label: "Delete" },
          { value: "search", label: "Search" },
        ]
      case "binary-tree":
        return [
          { value: "insert", label: "Insert" },
          { value: "inorder", label: "Inorder Traversal" },
          { value: "preorder", label: "Preorder Traversal" },
          { value: "postorder", label: "Postorder Traversal" },
        ]
      case "bst":
        return [
          { value: "insert", label: "Insert" },
          { value: "delete", label: "Delete" },
          { value: "search", label: "Search" },
        ]
      case "heap":
        return [
          { value: "insert", label: "Insert" },
          { value: "extract-max", label: "Extract Max" },
          { value: "extract-min", label: "Extract Min" },
        ]
      default:
        return []
    }
  }

  const needsValue = (operation: string) => {
    const noValueOps = [
      "pop",
      "peek",
      "dequeue",
      "front",
      "inorder",
      "preorder",
      "postorder",
      "extract-max",
      "extract-min",
    ]
    return !noValueOps.includes(operation)
  }

  const addOperation = () => {
    if (!currentOperation) return

    const newOp: any = { type: currentOperation }
    if (needsValue(currentOperation) && currentValue) {
      newOp.value = Number.parseInt(currentValue)
    }

    setOperations([...operations, newOp])
    setCurrentValue("")
  }

  const removeOperation = (index: number) => {
    setOperations(operations.filter((_, i) => i !== index))
  }

  const executeOperations = () => {
    if (operations.length === 0) return
    onExecute(operations)
  }

  const clearOperations = () => {
    setOperations([])
  }

  const addPresetOperations = () => {
    let preset: any[] = []

    switch (type) {
      case "stack":
        preset = [
          { type: "push", value: 10 },
          { type: "push", value: 20 },
          { type: "push", value: 30 },
          { type: "peek" },
          { type: "pop" },
          { type: "pop" },
        ]
        break
      case "queue":
        preset = [
          { type: "enqueue", value: 5 },
          { type: "enqueue", value: 15 },
          { type: "enqueue", value: 25 },
          { type: "front" },
          { type: "dequeue" },
          { type: "dequeue" },
        ]
        break
      case "linked-list":
        preset = [
          { type: "insert-head", value: 10 },
          { type: "insert-tail", value: 20 },
          { type: "insert-head", value: 5 },
          { type: "search", value: 20 },
          { type: "delete", value: 10 },
        ]
        break
      case "binary-tree":
        preset = [
          { type: "insert", value: 50 },
          { type: "insert", value: 30 },
          { type: "insert", value: 70 },
          { type: "insert", value: 20 },
          { type: "insert", value: 40 },
          { type: "inorder" },
        ]
        break
      case "bst":
        preset = [
          { type: "insert", value: 50 },
          { type: "insert", value: 30 },
          { type: "insert", value: 70 },
          { type: "insert", value: 20 },
          { type: "insert", value: 40 },
          { type: "search", value: 40 },
          { type: "delete", value: 30 },
        ]
        break
      case "heap":
        preset = [
          { type: "insert", value: 10 },
          { type: "insert", value: 20 },
          { type: "insert", value: 15 },
          { type: "insert", value: 30 },
          { type: "extract-max" },
        ]
        break
    }

    setOperations(preset)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">
          {type.charAt(0).toUpperCase() + type.slice(1).replace("-", " ")} Operations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Label htmlFor="operation">Operation</Label>
            <Select value={currentOperation} onValueChange={setCurrentOperation}>
              <SelectTrigger>
                <SelectValue placeholder="Select operation" />
              </SelectTrigger>
              <SelectContent>
                {getAvailableOperations().map((op) => (
                  <SelectItem key={op.value} value={op.value}>
                    {op.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {currentOperation && needsValue(currentOperation) && (
            <div className="flex-1">
              <Label htmlFor="value">Value</Label>
              <Input
                id="value"
                type="number"
                value={currentValue}
                onChange={(e) => setCurrentValue(e.target.value)}
                placeholder="Enter value"
              />
            </div>
          )}

          <div className="flex items-end">
            <Button onClick={addOperation} disabled={!currentOperation}>
              Add
            </Button>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label>Operations Queue ({operations.length})</Label>
            <div className="space-x-2">
              <Button variant="outline" size="sm" onClick={addPresetOperations}>
                Add Preset
              </Button>
              <Button variant="outline" size="sm" onClick={clearOperations}>
                Clear
              </Button>
            </div>
          </div>

          <div className="max-h-32 overflow-y-auto space-y-1">
            {operations.map((op, index) => (
              <div key={index} className="flex justify-between items-center p-2 bg-muted rounded text-sm">
                <span>
                  {op.type}
                  {op.value !== undefined ? ` (${op.value})` : ""}
                </span>
                <Button variant="ghost" size="sm" onClick={() => removeOperation(index)} className="h-6 w-6 p-0">
                  ×
                </Button>
              </div>
            ))}
          </div>
        </div>

        <Button onClick={executeOperations} disabled={operations.length === 0} className="w-full">
          Execute Operations
        </Button>
      </CardContent>
    </Card>
  )
}

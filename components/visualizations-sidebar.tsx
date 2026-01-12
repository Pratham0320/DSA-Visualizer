"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { getAlgorithmsByCategory } from "@/lib/algorithm-registry"

interface VisualizationsSidebarProps {
  selectedAlgorithm: string
  onAlgorithmSelect: (algorithmId: string) => void
}

const algorithmCategories = [
  {
    title: "Sorting Algorithms",
    category: "sorting" as const,
    description: "Compare and arrange elements in order",
  },
  {
    title: "Searching Algorithms",
    category: "searching" as const,
    description: "Find specific elements in data",
  },
  {
    title: "Data Structures",
    category: "data-structure" as const,
    description: "Organize and manipulate data",
  },
]

export function VisualizationsSidebar({ selectedAlgorithm, onAlgorithmSelect }: VisualizationsSidebarProps) {
  return (
    <div className="w-80 bg-muted/30 border-r p-6 overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Algorithms</h2>
        <p className="text-sm text-muted-foreground">Select an algorithm to visualize its step-by-step execution</p>
      </div>

      <div className="space-y-6">
        {algorithmCategories.map((category) => {
          const categoryAlgorithms = getAlgorithmsByCategory(category.category)

          return (
            <Card key={category.title}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {categoryAlgorithms.length}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </CardHeader>
              <CardContent className="space-y-2">
                {categoryAlgorithms.map((algorithm) => (
                  <Button
                    key={algorithm.id}
                    variant={selectedAlgorithm === algorithm.id ? "default" : "ghost"}
                    className={cn(
                      "w-full justify-start text-left h-auto p-3",
                      selectedAlgorithm === algorithm.id && "bg-primary text-primary-foreground",
                    )}
                    onClick={() => onAlgorithmSelect(algorithm.id)}
                  >
                    <div>
                      <div className="font-medium">{algorithm.name}</div>
                      <div className="text-xs opacity-80 mt-1">Avg: {algorithm.timeComplexity.average}</div>
                    </div>
                  </Button>
                ))}

                {categoryAlgorithms.length === 0 && (
                  <div className="text-sm text-muted-foreground text-center py-4">Coming soon...</div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-8 p-4 bg-muted/50 rounded-lg">
        <h4 className="font-semibold mb-2 text-sm">Quick Tips</h4>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Use controls to step through algorithms</li>
          <li>• Adjust speed for better understanding</li>
          <li>• Try different input sizes</li>
          <li>• Watch complexity in real-time</li>
        </ul>
      </div>
    </div>
  )
}

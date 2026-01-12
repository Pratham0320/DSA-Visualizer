import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface LegendItem {
  color: string
  label: string
  description: string
}

interface AlgorithmLegendProps {
  items?: LegendItem[]
  algorithmType?: "sorting" | "searching" | "data-structure"
}

const defaultSortingLegend: LegendItem[] = [
  { color: "bg-primary/70", label: "Unsorted", description: "Elements not yet in final position" },
  { color: "bg-yellow-500", label: "Comparing", description: "Elements being compared" },
  { color: "bg-red-500", label: "Swapping", description: "Elements being swapped" },
  { color: "bg-green-500", label: "Sorted", description: "Elements in final position" },
  { color: "bg-blue-500", label: "Current", description: "Currently selected element" },
]

const defaultSearchingLegend: LegendItem[] = [
  { color: "bg-primary/70", label: "Unsearched", description: "Elements not yet checked" },
  { color: "bg-blue-500", label: "Current", description: "Currently checking element" },
  { color: "bg-orange-500", label: "Boundary", description: "Search boundary (left/right)" },
  { color: "bg-purple-500", label: "Middle", description: "Middle element in binary search" },
  { color: "bg-green-500", label: "Found", description: "Target element found" },
]

const defaultDataStructureLegend: LegendItem[] = [
  { color: "bg-gray-200", label: "Default", description: "Normal state element" },
  { color: "bg-blue-500", label: "Active", description: "Currently being inserted/modified" },
  { color: "bg-green-500", label: "Current", description: "Currently selected/visited node" },
  { color: "bg-red-500", label: "Highlighted", description: "Element being deleted/found" },
  { color: "bg-purple-500", label: "Traversing", description: "Node being traversed" },
  { color: "bg-orange-500", label: "Queue/Stack", description: "Elements in queue or stack" },
]

export function AlgorithmLegend({ items, algorithmType = "sorting" }: AlgorithmLegendProps) {
  const getLegendItems = () => {
    if (items) return items

    switch (algorithmType) {
      case "sorting":
        return defaultSortingLegend
      case "searching":
        return defaultSearchingLegend
      case "data-structure":
        return defaultDataStructureLegend
      default:
        return defaultSortingLegend
    }
  }

  const legendItems = getLegendItems()

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Legend</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {legendItems.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className={`w-4 h-4 ${item.color} rounded shadow-sm`} />
              <div className="flex-1">
                <div className="font-medium text-sm">{item.label}</div>
                <div className="text-xs text-muted-foreground">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

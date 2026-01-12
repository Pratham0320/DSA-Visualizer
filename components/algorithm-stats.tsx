import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface AlgorithmStatsProps {
  comparisons?: number
  swaps?: number
  steps?: number
  currentStep?: number
  isCompleted?: boolean
}

export function AlgorithmStats({
  comparisons = 0,
  swaps = 0,
  steps = 0,
  currentStep = 0,
  isCompleted = false,
}: AlgorithmStatsProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          Statistics
          {isCompleted && (
            <Badge variant="default" className="bg-green-500">
              Completed
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{currentStep}</div>
            <div className="text-xs text-muted-foreground">Current Step</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{steps}</div>
            <div className="text-xs text-muted-foreground">Total Steps</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-500">{comparisons}</div>
            <div className="text-xs text-muted-foreground">Comparisons</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-500">{swaps}</div>
            <div className="text-xs text-muted-foreground">Swaps</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

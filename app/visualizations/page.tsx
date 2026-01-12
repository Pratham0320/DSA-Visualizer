"use client"

import { useState } from "react"
import { VisualizationsSidebar } from "@/components/visualizations-sidebar"
import { VisualizationPanel } from "@/components/visualization-panel"

export default function VisualizationsPage() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string>("bubble-sort")

  return (
    <div className="flex min-h-screen pt-16">
      <VisualizationsSidebar selectedAlgorithm={selectedAlgorithm} onAlgorithmSelect={setSelectedAlgorithm} />
      <VisualizationPanel selectedAlgorithm={selectedAlgorithm} />
    </div>
  )
}

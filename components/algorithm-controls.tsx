"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, SkipBack, SkipForward, Square, Rewind, FastForward } from "lucide-react"

interface AlgorithmControlsProps {
  isRunning: boolean
  isPlaying: boolean
  currentStep: number
  totalSteps: number
  speed: number
  onStart: () => void
  onPause: () => void
  onReset: () => void
  onStepForward: () => void
  onStepBackward: () => void
  onSpeedChange: (speed: number) => void
  onAutoPlay: () => void
  disabled?: boolean
}

export function AlgorithmControls({
  isRunning,
  isPlaying,
  currentStep,
  totalSteps,
  speed,
  onStart,
  onPause,
  onReset,
  onStepForward,
  onStepBackward,
  onSpeedChange,
  onAutoPlay,
  disabled = false,
}: AlgorithmControlsProps) {
  const [localSpeed, setLocalSpeed] = useState([speed])

  useEffect(() => {
    setLocalSpeed([speed])
  }, [speed])

  const handleSpeedChange = (newSpeed: number[]) => {
    setLocalSpeed(newSpeed)
    onSpeedChange(newSpeed[0])
  }

  const progress = totalSteps > 0 ? (currentStep / (totalSteps - 1)) * 100 : 0

  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm">Progress</Label>
          <Badge variant="outline" className="text-xs">
            {currentStep + 1} / {totalSteps}
          </Badge>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div className="bg-primary h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Main Controls */}
      <div className="flex items-center justify-center gap-2">
        <Button onClick={onStart} disabled={disabled || isRunning} size="sm" className="flex items-center gap-2">
          <Play className="w-4 h-4" />
          Start
        </Button>

        <Button
          onClick={isPlaying ? onPause : onAutoPlay}
          disabled={disabled || !isRunning}
          size="sm"
          variant="outline"
          className="flex items-center gap-2 bg-transparent"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? "Pause" : "Auto"}
        </Button>

        <Button
          onClick={onReset}
          disabled={disabled}
          size="sm"
          variant="outline"
          className="flex items-center gap-2 bg-transparent"
        >
          <Square className="w-4 h-4" />
          Reset
        </Button>
      </div>

      {/* Step Controls */}
      <div className="flex items-center justify-center gap-1">
        <Button
          onClick={() => {
            for (let i = 0; i < 5 && currentStep > 0; i++) {
              onStepBackward()
            }
          }}
          disabled={disabled || !isRunning || currentStep === 0}
          size="sm"
          variant="ghost"
        >
          <Rewind className="w-4 h-4" />
        </Button>

        <Button
          onClick={onStepBackward}
          disabled={disabled || !isRunning || currentStep === 0}
          size="sm"
          variant="ghost"
        >
          <SkipBack className="w-4 h-4" />
        </Button>

        <Button
          onClick={onStepForward}
          disabled={disabled || !isRunning || currentStep >= totalSteps - 1}
          size="sm"
          variant="ghost"
        >
          <SkipForward className="w-4 h-4" />
        </Button>

        <Button
          onClick={() => {
            for (let i = 0; i < 5 && currentStep < totalSteps - 1; i++) {
              onStepForward()
            }
          }}
          disabled={disabled || !isRunning || currentStep >= totalSteps - 1}
          size="sm"
          variant="ghost"
        >
          <FastForward className="w-4 h-4" />
        </Button>
      </div>

      {/* Speed Control */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm">Animation Speed</Label>
          <Badge variant="secondary" className="text-xs">
            {localSpeed[0]}ms
          </Badge>
        </div>
        <Slider
          min={100}
          max={2000}
          step={100}
          value={localSpeed}
          onValueChange={handleSpeedChange}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Fast</span>
          <span>Slow</span>
        </div>
      </div>
    </div>
  )
}

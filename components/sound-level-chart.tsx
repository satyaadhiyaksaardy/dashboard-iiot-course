"use client"

import { useMemo } from "react"

interface SoundLevelChartProps {
  soundHistory: number[]
  currentLevel: number
  status: string
  className?: string
}

export function SoundLevelChart({ soundHistory, currentLevel, status, className = "" }: SoundLevelChartProps) {
  const { pathData, maxValue, minValue } = useMemo(() => {
    if (!soundHistory.length) return { pathData: "", maxValue: 100, minValue: 0 }
    
    const max = Math.max(...soundHistory)
    const min = Math.min(...soundHistory)
    const range = max - min || 1
    
    // Create SVG path for the line chart
    const width = 200
    const height = 40
    const padding = 2
    
    const points = soundHistory.map((value, index) => {
      const x = padding + (index / (soundHistory.length - 1)) * (width - padding * 2)
      const y = height - padding - ((value - min) / range) * (height - padding * 2)
      return `${x},${y}`
    })
    
    const pathData = `M ${points.join(' L ')}`
    
    return { pathData, maxValue: max, minValue: min }
  }, [soundHistory])

  const statusColors = {
    calm: "#22c55e",      // green
    discomfort: "#eab308", // yellow
    critical: "#ef4444",   // red
    listening: "#3b82f6"   // blue
  }

  const strokeColor = statusColors[status as keyof typeof statusColors] || statusColors.calm

  return (
    <div className={`relative ${className}`}>
      <div className="w-full h-10 bg-muted/20 rounded-lg overflow-hidden relative">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 200 40"
          className="absolute inset-0"
        >
          {/* Background grid lines */}
          <defs>
            <pattern id="grid" width="20" height="8" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 8" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="200" height="40" fill="url(#grid)" />
          
          {/* Sound level line */}
          {pathData && (
            <path
              d={pathData}
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-sm"
            />
          )}
          
          {/* Current level indicator */}
          {soundHistory.length > 0 && (
            <circle
              cx={196}
              cy={40 - 2 - ((currentLevel - minValue) / (maxValue - minValue || 1)) * (40 - 4)}
              r="3"
              fill={strokeColor}
              className="drop-shadow-sm animate-pulse"
            />
          )}
        </svg>
        
        {/* Overlay with current reading */}
        <div className="absolute top-1 left-2 text-xs font-mono text-muted-foreground">
          {minValue}dB
        </div>
        <div className="absolute top-1 right-2 text-xs font-mono text-foreground font-semibold">
          {currentLevel}dB
        </div>
        <div className="absolute bottom-1 left-2 text-xs font-mono text-muted-foreground">
          60s ago
        </div>
        <div className="absolute bottom-1 right-2 text-xs font-mono text-muted-foreground">
          now
        </div>
      </div>
      
      {/* Peak indicator */}
      {maxValue > 70 && (
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-400 rounded-full animate-pulse" 
             title={`Peak: ${maxValue}dB`} />
      )}
    </div>
  )
}
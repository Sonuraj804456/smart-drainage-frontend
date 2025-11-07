"use client"

import { Cloud, Droplets, Wind } from "lucide-react"

export default function WeatherWidget() {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Weather Forecast</h2>

      <div className="space-y-4">
        <div className="text-center pb-4 border-b border-border">
          <Cloud className="inline-block text-yellow-300 mb-2" size={32} />
          <p className="text-sm text-muted-foreground">Partly Cloudy</p>
          <p className="text-3xl font-bold text-foreground">18°C</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Droplets size={18} className="text-blue-400" />
              <span className="text-sm text-muted-foreground">Humidity</span>
            </div>
            <span className="font-semibold text-foreground">65%</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wind size={18} className="text-cyan-400" />
              <span className="text-sm text-muted-foreground">Wind</span>
            </div>
            <span className="font-semibold text-foreground">12 km/h</span>
          </div>
        </div>

        <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded">
          <p className="text-xs text-yellow-300 font-medium">Heavy rain expected tomorrow</p>
          <p className="text-xs text-yellow-400 mt-1">Prepare drainage systems for increased flow</p>
        </div>
      </div>
    </div>
  )
}

"use client"

import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react"

export default function RecentAlerts() {
  const alerts = [
    { type: "warning", message: "High flow detected in Zone C", time: "5 min ago" },
    { type: "info", message: "Maintenance completed in Zone A", time: "2 hours ago" },
    { type: "alert", message: "Blockage detected in secondary line", time: "4 hours ago" },
  ]

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>

      <div className="space-y-3">
        {alerts.map((alert, idx) => {
          const Icon = alert.type === "warning" ? AlertTriangle : alert.type === "info" ? CheckCircle : AlertCircle
          const color =
            alert.type === "warning" ? "text-yellow-400" : alert.type === "info" ? "text-green-400" : "text-red-400"

          return (
            <div key={idx} className="flex gap-3 p-3 bg-background/50 rounded border border-border/50">
              <Icon className={`${color} flex-shrink-0`} size={18} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

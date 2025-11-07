"use client"

interface SystemStatusProps {
  health: number
}

export default function SystemStatus({ health }: SystemStatusProps) {
  const zones = [
    { name: "Zone A - Main Line", status: "Operational", flow: 450, capacity: 500, alert: false },
    { name: "Zone B - Secondary", status: "Operational", flow: 380, capacity: 400, alert: false },
    { name: "Zone C - Outfall", status: "Warning", flow: 420, capacity: 450, alert: true },
  ]

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">System Status</h2>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm text-muted-foreground">Live</span>
        </div>
      </div>

      <div className="space-y-4">
        {zones.map((zone) => (
          <div
            key={zone.name}
            className={`p-4 rounded-lg border ${
              zone.alert ? "bg-yellow-500/5 border-yellow-500/30" : "bg-background/50 border-border"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-medium text-foreground">{zone.name}</p>
                <p className={`text-xs ${zone.alert ? "text-yellow-400" : "text-green-400"}`}>{zone.status}</p>
              </div>
              <span className="text-sm font-semibold text-foreground">
                {zone.flow}/{zone.capacity} L/s
              </span>
            </div>
            <div className="w-full h-2 bg-background rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${zone.alert ? "bg-yellow-500" : "bg-blue-500"}`}
                style={{ width: `${(zone.flow / zone.capacity) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

"use client"

interface FlowMetricsProps {
  currentFlow: number
}

export default function FlowMetrics({ currentFlow }: FlowMetricsProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-xl font-semibold text-foreground mb-6">Flow Rate Analysis</h2>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-end mb-3">
            <p className="text-sm text-muted-foreground">Current Flow Rate</p>
            <p className="text-2xl font-bold text-blue-400">{Math.round(currentFlow)} L/s</p>
          </div>
          <div className="h-24 bg-background/50 rounded-lg flex items-end justify-around p-4">
            {[45, 62, 58, 75, 80, 85, 78, 90].map((val, idx) => (
              <div
                key={idx}
                className="flex-1 mx-1 bg-blue-500/60 rounded-t transition-all"
                style={{ height: `${(val / 100) * 80}%` }}
              ></div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Peak Flow", value: "2,150 L/s", time: "Today 3:45 PM" },
            { label: "Avg Flow", value: "1,380 L/s", time: "Last 24h" },
            { label: "Min Flow", value: "890 L/s", time: "Last 24h" },
          ].map((stat) => (
            <div key={stat.label} className="p-3 bg-background/50 rounded border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p className="font-semibold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

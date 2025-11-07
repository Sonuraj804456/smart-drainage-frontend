"use client"

import { useState } from "react"
import { Cloud, CloudRain, Zap, AlertTriangle, Bell, CheckCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface WeatherEvent {
  id: string
  type: "Heavy Rain" | "Thunderstorm" | "Flooding" | "Drought" | "Temperature Extreme"
  severity: "Low" | "Medium" | "High" | "Critical"
  probability: number
  startTime: string
  duration: number
  affectedZones: string[]
  description: string
}

interface PredictiveAlert {
  id: string
  title: string
  reason: string
  urgency: "Low" | "Medium" | "High" | "Critical"
  zones: string[]
  suggestedActions: string[]
  dueDate: string
  status: "Active" | "Acknowledged" | "Resolved"
}

export default function PredictiveAlerts() {
  const [weatherEvents, setWeatherEvents] = useState<WeatherEvent[]>([
    {
      id: "1",
      type: "Heavy Rain",
      severity: "High",
      probability: 92,
      startTime: "2024-11-08 18:00",
      duration: 4,
      affectedZones: ["A", "B", "C"],
      description: "Significant rainfall expected across all zones, with peak intensity around 8 PM",
    },
    {
      id: "2",
      type: "Thunderstorm",
      severity: "Medium",
      probability: 65,
      startTime: "2024-11-09 15:00",
      duration: 2,
      affectedZones: ["B"],
      description: "Isolated thunderstorms possible in Zone B with wind gusts up to 40 mph",
    },
    {
      id: "3",
      type: "Flooding",
      severity: "Critical",
      probability: 45,
      startTime: "2024-11-12 00:00",
      duration: 8,
      affectedZones: ["C"],
      description: "Extended rainfall period may cause localized flooding in low-lying areas",
    },
  ])

  const [alerts, setAlerts] = useState<PredictiveAlert[]>([
    {
      id: "a1",
      title: "Prepare for Heavy Rainfall",
      reason: "Heavy rain forecast with 92% probability",
      urgency: "High",
      zones: ["A", "B", "C"],
      suggestedActions: [
        "Inspect outfall pipes for blockages",
        "Clear debris from main drain",
        "Check pump station capacity",
        "Verify valve operation",
      ],
      dueDate: "2024-11-08 17:00",
      status: "Active",
    },
    {
      id: "a2",
      title: "Zone B Thunderstorm Alert",
      reason: "Thunderstorm with 65% probability in Zone B",
      urgency: "Medium",
      zones: ["B"],
      suggestedActions: ["Monitor Zone B flow rates", "Have response team on standby", "Check emergency pump status"],
      dueDate: "2024-11-09 14:00",
      status: "Active",
    },
    {
      id: "a3",
      title: "Critical Flooding Risk",
      reason: "Extended rainfall may cause localized flooding",
      urgency: "Critical",
      zones: ["C"],
      suggestedActions: [
        "Increase monitoring frequency to 15 minutes",
        "Pre-position emergency equipment",
        "Alert field teams to be ready for deployment",
        "Prepare emergency spillway",
      ],
      dueDate: "2024-11-11 20:00",
      status: "Active",
    },
  ])

  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState<Set<string>>(new Set())

  const handleAcknowledge = (alertId: string) => {
    setAcknowledgedAlerts((prev) => {
      const newSet = new Set(prev)
      newSet.add(alertId)
      return newSet
    })
    setAlerts(alerts.map((a) => (a.id === alertId ? { ...a, status: "Acknowledged" as const } : a)))
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-red-500/20 border-red-500/50 text-red-300"
      case "High":
        return "bg-orange-500/20 border-orange-500/50 text-orange-300"
      case "Medium":
        return "bg-yellow-500/20 border-yellow-500/50 text-yellow-300"
      case "Low":
        return "bg-green-500/20 border-green-500/50 text-green-300"
      default:
        return "bg-blue-500/20 border-blue-500/50 text-blue-300"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-red-500/30 text-red-200"
      case "High":
        return "bg-orange-500/30 text-orange-200"
      case "Medium":
        return "bg-yellow-500/30 text-yellow-200"
      case "Low":
        return "bg-green-500/30 text-green-200"
      default:
        return "bg-blue-500/30 text-blue-200"
    }
  }

  const getWeatherIcon = (type: string) => {
    switch (type) {
      case "Heavy Rain":
        return <CloudRain className="w-5 h-5" />
      case "Thunderstorm":
        return <Zap className="w-5 h-5" />
      case "Flooding":
        return <AlertTriangle className="w-5 h-5" />
      default:
        return <Cloud className="w-5 h-5" />
    }
  }

  const activeAlertsCount = alerts.filter((a) => a.status === "Active").length
  const criticalCount = alerts.filter((a) => a.urgency === "Critical" && a.status === "Active").length

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Predictive Alerts</h1>
        <p className="text-muted-foreground">Weather-based maintenance predictions and risk assessment</p>
      </div>

      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-500/10 border-blue-500/30">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground mb-2">Active Alerts</p>
            <p className="text-3xl font-bold text-blue-300">{activeAlertsCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-red-500/10 border-red-500/30">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground mb-2">Critical Risk</p>
            <p className="text-3xl font-bold text-red-300">{criticalCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-cyan-500/10 border-cyan-500/30">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground mb-2">Weather Events</p>
            <p className="text-3xl font-bold text-cyan-300">{weatherEvents.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-500/10 border-purple-500/30">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground mb-2">Zones at Risk</p>
            <p className="text-3xl font-bold text-purple-300">{new Set(alerts.flatMap((a) => a.zones)).size}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weather Forecast */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Weather Forecast</h2>
          <div className="space-y-3">
            {weatherEvents.map((event) => (
              <Card key={event.id} className={`border ${getSeverityColor(event.severity)}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">{getWeatherIcon(event.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-foreground">{event.type}</h3>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-1 rounded font-medium ${getSeverityBadge(event.severity)}`}>
                            {event.severity}
                          </span>
                          <span className="text-xs px-2 py-1 rounded bg-background/30 text-foreground">
                            {event.probability}% probability
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-muted-foreground">
                          📅 {event.startTime} ({event.duration}h duration)
                        </span>
                        <span className="text-muted-foreground">📍 Zones: {event.affectedZones.join(", ")}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Risk Heatmap by Zone */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Zone Risk Assessment</h2>
          <div className="bg-card rounded-lg border border-border p-4 space-y-3">
            {["A", "B", "C"].map((zone) => {
              const zoneAlerts = alerts.filter((a) => a.zones.includes(zone) && a.status === "Active")
              const maxUrgency = zoneAlerts.length > 0 ? zoneAlerts[0].urgency : "Low"
              const riskLevel = zoneAlerts.length > 0 ? zoneAlerts.length * 33 : 0

              return (
                <div key={zone} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Zone {zone}</span>
                    <span className={`text-xs px-2 py-1 rounded ${getSeverityBadge(maxUrgency)}`}>{maxUrgency}</span>
                  </div>
                  <div className="w-full h-2 bg-background/50 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        riskLevel > 66
                          ? "bg-red-500"
                          : riskLevel > 33
                            ? "bg-yellow-500"
                            : riskLevel > 0
                              ? "bg-blue-500"
                              : "bg-green-500"
                      }`}
                      style={{ width: `${Math.min(riskLevel, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-muted-foreground">{zoneAlerts.length} active alerts</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Predictive Maintenance Alerts */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Recommended Actions</h2>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <Card key={alert.id} className="border border-border">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Bell
                        className={`w-4 h-4 ${
                          alert.urgency === "Critical"
                            ? "text-red-400"
                            : alert.urgency === "High"
                              ? "text-orange-400"
                              : alert.urgency === "Medium"
                                ? "text-yellow-400"
                                : "text-green-400"
                        }`}
                      />
                      <h3 className="font-semibold text-foreground">{alert.title}</h3>
                      <Badge className={getSeverityBadge(alert.urgency)}>{alert.urgency}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{alert.reason}</p>
                    <div className="bg-background/30 rounded p-3 mb-3">
                      <p className="text-xs font-medium text-muted-foreground mb-2">Suggested Actions:</p>
                      <ul className="space-y-1">
                        {alert.suggestedActions.map((action, idx) => (
                          <li key={idx} className="text-sm text-foreground flex items-start gap-2">
                            <span className="text-muted-foreground mt-1">•</span>
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-1 rounded bg-background/50 text-muted-foreground">
                        Zones: {alert.zones.join(", ")}
                      </span>
                      <span className="px-2 py-1 rounded bg-background/50 text-muted-foreground">
                        Due: {alert.dueDate}
                      </span>
                      {alert.status === "Acknowledged" && (
                        <span className="px-2 py-1 rounded bg-green-500/20 text-green-300 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Acknowledged
                        </span>
                      )}
                    </div>
                  </div>
                  {alert.status === "Active" && (
                    <Button onClick={() => handleAcknowledge(alert.id)} variant="outline" size="sm" className="mt-1">
                      Acknowledge
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

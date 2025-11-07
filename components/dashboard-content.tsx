"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Activity, AlertTriangle, Droplet, Zap } from "lucide-react"
import SystemStatus from "./system-status"
import FlowMetrics from "./flow-metrics"
import WeatherWidget from "./weather-widget"
import RecentAlerts from "./recent-alerts"

export default function DashboardContent() {
  const [systemHealth, setSystemHealth] = useState(92)
  const [currentFlow, setCurrentFlow] = useState(1250)

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemHealth((prev) => {
        const change = (Math.random() - 0.5) * 4
        return Math.max(70, Math.min(98, prev + change))
      })
      setCurrentFlow((prev) => {
        const change = (Math.random() - 0.5) * 150
        return Math.max(800, Math.min(2000, prev + change))
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Drainage System Monitor</h1>
        <p className="text-muted-foreground">Real-time monitoring and predictive maintenance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon={<Activity className="text-blue-400" size={24} />}
          label="System Health"
          value={`${Math.round(systemHealth)}%`}
          trend="↑ 2.5%"
          color="blue"
        />
        <MetricCard
          icon={<Droplet className="text-cyan-400" size={24} />}
          label="Current Flow"
          value={`${Math.round(currentFlow)} L/s`}
          trend="Normal"
          color="cyan"
        />
        <MetricCard
          icon={<AlertTriangle className="text-yellow-400" size={24} />}
          label="Active Alerts"
          value="2"
          trend="↓ 50%"
          color="yellow"
        />
        <MetricCard
          icon={<Zap className="text-green-400" size={24} />}
          label="Uptime"
          value="99.8%"
          trend="↑ Excellent"
          color="green"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SystemStatus health={systemHealth} />
          <FlowMetrics currentFlow={currentFlow} />
        </div>

        <div className="space-y-6">
          <WeatherWidget />
          <RecentAlerts />
        </div>
      </div>
    </div>
  )
}

interface MetricCardProps {
  icon: React.ReactNode
  label: string
  value: string
  trend: string
  color: "blue" | "cyan" | "yellow" | "green"
}

function MetricCard({ icon, label, value, trend, color }: MetricCardProps) {
  const bgColor = {
    blue: "bg-blue-500/10 border-blue-500/30",
    cyan: "bg-cyan-500/10 border-cyan-500/30",
    yellow: "bg-yellow-500/10 border-yellow-500/30",
    green: "bg-green-500/10 border-green-500/30",
  }[color]

  return (
    <div className={`${bgColor} border rounded-lg p-6 backdrop-blur-sm`}>
      <div className="flex items-start justify-between mb-4">
        <div>{icon}</div>
        <span className="text-xs font-medium text-green-300">{trend}</span>
      </div>
      <p className="text-sm text-muted-foreground mb-2">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </div>
  )
}

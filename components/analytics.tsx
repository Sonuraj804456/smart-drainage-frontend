"use client"

import { useState } from "react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, TrendingUp, TrendingDown } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data for charts
const flowData = [
  { month: "Jan", avgFlow: 1200, peakFlow: 2100, minFlow: 850 },
  { month: "Feb", avgFlow: 1350, peakFlow: 2250, minFlow: 920 },
  { month: "Mar", avgFlow: 1280, peakFlow: 2180, minFlow: 890 },
  { month: "Apr", avgFlow: 1420, peakFlow: 2400, minFlow: 980 },
  { month: "May", avgFlow: 1580, peakFlow: 2650, minFlow: 1050 },
  { month: "Jun", avgFlow: 1650, peakFlow: 2800, minFlow: 1100 },
  { month: "Jul", avgFlow: 1720, peakFlow: 2900, minFlow: 1150 },
  { month: "Aug", avgFlow: 1680, peakFlow: 2850, minFlow: 1120 },
  { month: "Sep", avgFlow: 1550, peakFlow: 2600, minFlow: 1030 },
  { month: "Oct", avgFlow: 1420, peakFlow: 2400, minFlow: 950 },
  { month: "Nov", avgFlow: 1380, peakFlow: 2350, minFlow: 920 },
  { month: "Dec", avgFlow: 1290, peakFlow: 2200, minFlow: 860 },
]

const performanceData = [
  { name: "Zone A", efficiency: 94, uptime: 99.8, responseTime: 2.1 },
  { name: "Zone B", efficiency: 89, uptime: 99.5, responseTime: 2.4 },
  { name: "Zone C", efficiency: 92, uptime: 99.7, responseTime: 2.2 },
]

const eventData = [
  { month: "Jan", total: 145, critical: 3, warnings: 12 },
  { month: "Feb", total: 152, critical: 5, warnings: 14 },
  { month: "Mar", total: 138, critical: 2, warnings: 10 },
  { month: "Apr", total: 168, critical: 6, warnings: 18 },
  { month: "May", total: 195, critical: 8, warnings: 22 },
  { month: "Jun", total: 210, critical: 9, warnings: 25 },
  { month: "Jul", total: 228, critical: 11, warnings: 28 },
  { month: "Aug", total: 218, critical: 10, warnings: 26 },
  { month: "Sep", total: 189, critical: 7, warnings: 20 },
  { month: "Oct", total: 164, critical: 4, warnings: 15 },
  { month: "Nov", total: 156, critical: 3, warnings: 13 },
  { month: "Dec", total: 142, critical: 2, warnings: 11 },
]

const maintenanceData = [
  { name: "Preventive", value: 45, fill: "#3b82f6" },
  { name: "Corrective", value: 28, fill: "#ef4444" },
  { name: "Emergency", value: 15, fill: "#f59e0b" },
  { name: "Scheduled", value: 12, fill: "#10b981" },
]

const COLORS = ["#3b82f6", "#ef4444", "#f59e0b", "#10b981"]

export default function AnalyticsContent() {
  const [timeRange, setTimeRange] = useState("12m")

  const stats = [
    { label: "Total Events", value: "2,156", change: "+12.5%", trend: "up" },
    { label: "Critical Alerts", value: "87", change: "-8.3%", trend: "down" },
    { label: "Maintenance Done", value: "234", change: "+24.1%", trend: "up" },
    { label: "System Uptime", value: "99.7%", change: "+0.2%", trend: "up" },
  ]

  const handleExportReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      timeRange,
      flowMetrics: flowData,
      performanceMetrics: performanceData,
      eventMetrics: eventData,
      maintenanceBreakdown: maintenanceData,
    }
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `drainage-system-report-${new Date().toISOString().split("T")[0]}.json`
    a.click()
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Analytics & Reports</h1>
          <p className="text-muted-foreground">System performance metrics and historical data</p>
        </div>
        <Button onClick={handleExportReport} className="flex items-center gap-2">
          <Download size={18} />
          Export Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div
                  className={`text-xs font-medium px-2 py-1 rounded ${
                    stat.trend === "up" ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 inline mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 inline mr-1" />
                  )}
                  {stat.change}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Charts */}
      <Tabs defaultValue="flow" className="space-y-4">
        <TabsList>
          <TabsTrigger value="flow">Flow Analysis</TabsTrigger>
          <TabsTrigger value="events">Events & Alerts</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        {/* Flow Analysis Tab */}
        <TabsContent value="flow">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Flow Rate Analysis</CardTitle>
              <CardDescription>Average, peak, and minimum flow rates over the year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={flowData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                    <YAxis stroke="rgba(255,255,255,0.5)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(30, 30, 30, 0.8)",
                        border: "1px solid rgba(255,255,255,0.2)",
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="avgFlow" stroke="#3b82f6" strokeWidth={2} name="Avg Flow (L/s)" />
                    <Line type="monotone" dataKey="peakFlow" stroke="#ef4444" strokeWidth={2} name="Peak Flow (L/s)" />
                    <Line type="monotone" dataKey="minFlow" stroke="#10b981" strokeWidth={2} name="Min Flow (L/s)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Events Tab */}
        <TabsContent value="events">
          <Card>
            <CardHeader>
              <CardTitle>Events & Alerts Over Time</CardTitle>
              <CardDescription>Total events, critical alerts, and warnings by month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={eventData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                    <YAxis stroke="rgba(255,255,255,0.5)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(30, 30, 30, 0.8)",
                        border: "1px solid rgba(255,255,255,0.2)",
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="total"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.3}
                      name="Total Events"
                    />
                    <Area
                      type="monotone"
                      dataKey="critical"
                      stackId="1"
                      stroke="#ef4444"
                      fill="#ef4444"
                      fillOpacity={0.3}
                      name="Critical"
                    />
                    <Area
                      type="monotone"
                      dataKey="warnings"
                      stackId="1"
                      stroke="#f59e0b"
                      fill="#f59e0b"
                      fillOpacity={0.3}
                      name="Warnings"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Zone Performance Comparison</CardTitle>
              <CardDescription>Efficiency, uptime, and response time by zone</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                    <YAxis stroke="rgba(255,255,255,0.5)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(30, 30, 30, 0.8)",
                        border: "1px solid rgba(255,255,255,0.2)",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="efficiency" fill="#3b82f6" name="Efficiency %" />
                    <Bar dataKey="uptime" fill="#10b981" name="Uptime %" />
                    <Bar dataKey="responseTime" fill="#f59e0b" name="Response Time (s)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Maintenance Tab */}
        <TabsContent value="maintenance">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Maintenance Breakdown</CardTitle>
                <CardDescription>Distribution of maintenance activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={maintenanceData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {maintenanceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(30, 30, 30, 0.8)",
                          border: "1px solid rgba(255,255,255,0.2)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Maintenance Statistics</CardTitle>
                <CardDescription>Detailed breakdown and trends</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {maintenanceData.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">{item.value} tasks</p>
                    </div>
                    <div className="w-full h-2 bg-background/50 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(item.value / 100) * 100}%`, backgroundColor: item.fill }}
                      ></div>
                    </div>
                  </div>
                ))}
                <div className="pt-4 border-t border-border/50 space-y-2">
                  <p className="text-sm font-medium text-foreground">Key Metrics</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 bg-background/50 rounded">
                      <p className="text-muted-foreground">Avg Time</p>
                      <p className="font-semibold text-foreground">2.3h</p>
                    </div>
                    <div className="p-2 bg-background/50 rounded">
                      <p className="text-muted-foreground">Completion Rate</p>
                      <p className="font-semibold text-foreground">92%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Summary Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>System Health Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: "Overall System Health", value: 94, trend: "+2%" },
                { label: "Blockage Detection", value: 89, trend: "+5%" },
                { label: "Maintenance Compliance", value: 91, trend: "+1%" },
                { label: "Alert Response Time", value: 96, trend: "-3%" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-foreground">{item.label}</p>
                    <span className="text-xs font-medium text-green-400">{item.trend}</span>
                  </div>
                  <div className="w-full h-2 bg-background/50 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { activity: "Critical Alerts Resolved", count: 12, date: "Last 30 days" },
                { activity: "Maintenance Tasks Completed", count: 34, date: "Last 30 days" },
                { activity: "Flow Anomalies Detected", count: 8, date: "Last 30 days" },
                { activity: "System Updates Applied", count: 3, date: "Last 30 days" },
              ].map((item) => (
                <div key={item.activity} className="flex items-center justify-between p-3 bg-background/30 rounded">
                  <div>
                    <p className="font-medium text-foreground">{item.activity}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <p className="text-lg font-bold text-blue-400">{item.count}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export { AnalyticsContent }

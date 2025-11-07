"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth-context"
import AuthPage from "@/components/auth-page"
import Sidebar from "@/components/sidebar"
import DashboardContent from "@/components/dashboard-content"
import MaintenanceTasks from "@/components/maintenance-tasks"
import PredictiveAlerts from "@/components/predictive-alerts"
import { AnalyticsContent } from "@/components/analytics"
import UserMenu from "@/components/user-menu"

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth()
  const [currentPage, setCurrentPage] = useState("dashboard")

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AuthPage />
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col">
        <header className="border-b border-border bg-card/50 px-8 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            {currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}
          </h2>
          <UserMenu />
        </header>
        <main className="flex-1 overflow-auto">
          {currentPage === "dashboard" && <DashboardContent />}
          {currentPage === "maintenance" && <MaintenanceTasks />}
          {currentPage === "alerts" && <PredictiveAlerts />}
          {currentPage === "analytics" && <AnalyticsContent />}
        </main>
      </div>
    </div>
  )
}

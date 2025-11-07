"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-context"
import LoginForm from "@/components/login-form"
import SignupForm from "@/components/signup-form"

interface AuthPageProps {
  onAuthSuccess?: () => void
}

export default function AuthPage({ onAuthSuccess }: AuthPageProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const [isSignup, setIsSignup] = useState(false)

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      onAuthSuccess?.()
    }
  }, [isAuthenticated, isLoading, onAuthSuccess])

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

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-2">DrainFlow</h1>
        <p className="text-muted-foreground">Drainage System Management</p>
      </div>

      {isSignup ? (
        <SignupForm onSuccess={onAuthSuccess} onSwitchToLogin={() => setIsSignup(false)} />
      ) : (
        <LoginForm onSuccess={onAuthSuccess} onSwitchToSignup={() => setIsSignup(true)} />
      )}

      <div className="mt-8 max-w-md w-full space-y-2 text-xs text-muted-foreground bg-card/50 rounded-lg p-4 border border-border/50">
        <p className="font-medium">Demo Accounts:</p>
        <div className="space-y-1 text-xs">
          <p>Admin: admin@drainflow.com / admin123</p>
          <p>Supervisor: supervisor@drainflow.com / supervisor123</p>
          <p>Technician: tech@drainflow.com / tech123</p>
        </div>
      </div>
    </div>
  )
}

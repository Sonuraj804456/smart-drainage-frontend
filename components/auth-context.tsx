"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type UserRole = "admin" | "supervisor" | "technician" | "viewer"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  department?: string
  phone?: string
  lastLogin?: string
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<void>
  updateUser: (user: Partial<User>) => void
  hasRole: (role: UserRole | UserRole[]) => boolean
  hasPermission: (permission: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: [
    "view_dashboard",
    "manage_tasks",
    "view_alerts",
    "view_analytics",
    "manage_users",
    "manage_settings",
    "export_reports",
    "delete_data",
  ],
  supervisor: ["view_dashboard", "manage_tasks", "view_alerts", "view_analytics", "export_reports", "assign_tasks"],
  technician: ["view_dashboard", "view_tasks", "update_tasks", "view_alerts", "report_issues"],
  viewer: ["view_dashboard", "view_alerts", "view_analytics"],
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Simulate loading session from storage
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error("Failed to parse stored user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate login API call
    if (!email || !password) throw new Error("Email and password required")

    const mockUsers: Record<string, { password: string; user: User }> = {
      "admin@drainflow.com": {
        password: "admin123",
        user: {
          id: "1",
          email: "admin@drainflow.com",
          name: "Admin User",
          role: "admin",
          department: "Management",
          phone: "555-0001",
          lastLogin: new Date().toISOString(),
          createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
        },
      },
      "supervisor@drainflow.com": {
        password: "supervisor123",
        user: {
          id: "2",
          email: "supervisor@drainflow.com",
          name: "John Supervisor",
          role: "supervisor",
          department: "Operations",
          phone: "555-0002",
          lastLogin: new Date().toISOString(),
          createdAt: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(),
        },
      },
      "tech@drainflow.com": {
        password: "tech123",
        user: {
          id: "3",
          email: "tech@drainflow.com",
          name: "Sarah Technician",
          role: "technician",
          department: "Field Operations",
          phone: "555-0003",
          lastLogin: new Date().toISOString(),
          createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
        },
      },
    }

    const userRecord = mockUsers[email]
    if (!userRecord || userRecord.password !== password) {
      throw new Error("Invalid email or password")
    }

    setUser(userRecord.user)
    localStorage.setItem("user", JSON.stringify(userRecord.user))
  }

  const signup = async (email: string, password: string, name: string, role: UserRole) => {
    if (!email || !password || !name) throw new Error("All fields required")
    if (password.length < 6) throw new Error("Password must be at least 6 characters")

    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role,
      department: "New Department",
      createdAt: new Date().toISOString(),
    }

    setUser(newUser)
    localStorage.setItem("user", JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))
    }
  }

  const hasRole = (role: UserRole | UserRole[]): boolean => {
    if (!user) return false
    if (Array.isArray(role)) {
      return role.includes(user.role)
    }
    return user.role === role
  }

  const hasPermission = (permission: string): boolean => {
    if (!user) return false
    const permissions = ROLE_PERMISSIONS[user.role] || []
    return permissions.includes(permission)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        signup,
        updateUser,
        hasRole,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

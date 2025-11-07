"use client"

import { useAuth } from "@/components/auth-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LogOut, Settings, User } from "lucide-react"

export default function UserMenu() {
  const { user, logout } = useAuth()

  if (!user) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2 bg-transparent">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
            <User size={16} />
          </div>
          <span className="text-sm">{user.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="px-2 py-1.5">
          <p className="text-xs font-medium text-muted-foreground">Email</p>
          <p className="text-sm text-foreground">{user.email}</p>
        </div>
        <div className="px-2 py-1.5">
          <p className="text-xs font-medium text-muted-foreground">Role</p>
          <p className="text-sm text-foreground capitalize">{user.role}</p>
        </div>
        {user.department && (
          <div className="px-2 py-1.5">
            <p className="text-xs font-medium text-muted-foreground">Department</p>
            <p className="text-sm text-foreground">{user.department}</p>
          </div>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="flex items-center gap-2">
          <Settings size={16} />
          <span>Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={logout} className="flex items-center gap-2 text-red-400">
          <LogOut size={16} />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

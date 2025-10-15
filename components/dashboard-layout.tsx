"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { auth } from "@/lib/auth"
import { storage } from "@/lib/storage"
import type { User } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Activity, LogOut } from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode
  requiredRole?: "doctor" | "nurse" | "admin"
}

export function DashboardLayout({ children, requiredRole }: DashboardLayoutProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const { user: sessionUser, isAuthenticated } = auth.getSession()

    if (!isAuthenticated || !sessionUser) {
      router.push("/")
      return
    }

    if (requiredRole && sessionUser.role !== requiredRole) {
      router.push(auth.getDashboardPath(sessionUser.role))
      return
    }

    setUser(sessionUser)
    setLoading(false)
  }, [router, requiredRole])

  const handleLogout = () => {
    if (user) {
      storage.logs.add({
        id: crypto.randomUUID(),
        action: "User Logout",
        userRole: user.role,
        userId: user.id,
        userName: user.fullName,
        timestamp: new Date().toISOString(),
      })
    }

    auth.clearSession()
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-8 h-8 animate-pulse text-primary mx-auto mb-2" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-semibold text-lg">Medical Patient System</h1>
              <p className="text-sm text-muted-foreground capitalize">{user.role} Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="font-medium text-sm">{user.fullName}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  )
}

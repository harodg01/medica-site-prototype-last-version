"use client"

import type { User, UserRole } from "./types"

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

export const auth = {
  getSession: (): AuthState => {
    if (typeof window === "undefined") {
      return { user: null, isAuthenticated: false }
    }
    const sessionData = sessionStorage.getItem("auth_session")
    if (!sessionData) {
      return { user: null, isAuthenticated: false }
    }
    const user = JSON.parse(sessionData)
    return { user, isAuthenticated: true }
  },

  setSession: (user: User) => {
    if (typeof window === "undefined") return
    sessionStorage.setItem("auth_session", JSON.stringify(user))
  },

  clearSession: () => {
    if (typeof window === "undefined") return
    sessionStorage.removeItem("auth_session")
  },

  getDashboardPath: (role: UserRole): string => {
    switch (role) {
      case "doctor":
        return "/doctor"
      case "nurse":
        return "/nurse"
      case "admin":
        return "/admin"
      default:
        return "/"
    }
  },
}

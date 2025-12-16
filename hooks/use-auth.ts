"use client"

import { useState, useEffect } from "react"
import { getUser, isAuthenticated, logout as logoutUser } from "@/lib/auth"

export function useAuth() {
  const [user, setUser] = useState(null)
  const [isAuth, setIsAuth] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (typeof window === "undefined") {
      setLoading(false)
      return
    }

    setIsAuth(isAuthenticated())
    setUser(getUser())
    setLoading(false)
  }, [])

  const logout = () => {
    logoutUser()
    setUser(null)
    setIsAuth(false)
  }

  return { user, isAuth, loading, logout }
}

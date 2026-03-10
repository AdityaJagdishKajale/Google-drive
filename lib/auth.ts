"use client"

// Client-side authentication utilities
export const AUTH_KEY = "thinkquick_auth"

export interface User {
  id: string
  name: string
  email: string
}

export function login(email: string, password: string): User | null {
  // Demo credentials (in production, this would be an API call)
  if (email && password.length >= 6) {
    const user: User = {
      id: "1",
      name: email.split("@")[0],
      email: email,
    }
    localStorage.setItem(AUTH_KEY, JSON.stringify(user))
    return user
  }
  return null
}

export function logout(): void {
  localStorage.removeItem(AUTH_KEY)
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null
  const userStr = localStorage.getItem(AUTH_KEY)
  if (!userStr) return null
  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export function isAuthenticated(): boolean {
  return getUser() !== null
}

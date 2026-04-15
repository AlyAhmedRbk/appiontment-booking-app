import { createContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react';
import { toast } from '../components/ui/Toast'
import { authAPI } from '../services/api'

interface User {
  id: number
  name: string
  email: string
  role: 'user' | 'admin'
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    if (token && savedUser) setUser(JSON.parse(savedUser))
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const res = await authAPI.login({ email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      setUser(res.data.user)
      toast.success(`Welcome back, ${res.data.user.name}!`)
      return true
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Invalid credentials')
      return false
    }
  }

  const register = async (name: string, email: string, password: string) => {
    try {
      await authAPI.register({ name, email, password })
      toast.success('Account created! Please login.')
      return true
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Registration failed')
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    toast.info('Logged out successfully')
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}
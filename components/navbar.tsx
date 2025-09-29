"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { LogOut, UserIcon, Settings, Shield, Scan, Users, HelpCircle } from "lucide-react"

interface MockUser {
  id: string
  email: string
  name: string
  role: string
  loginTime: string
}

export function Navbar() {
  const [user, setUser] = useState<MockUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkMockSession = () => {
      try {
        const mockUser = localStorage.getItem("ip-inspector-user")
        const mockSession = localStorage.getItem("ip-inspector-session")

        if (mockUser && mockSession) {
          setUser(JSON.parse(mockUser))
        } else {
          setUser(null)
        }
      } catch (error) {
        console.error("[v0] Error checking mock session:", error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkMockSession()

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "ip-inspector-user" || e.key === "ip-inspector-session") {
        checkMockSession()
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const handleSignOut = async () => {
    try {
      localStorage.removeItem("ip-inspector-user")
      localStorage.removeItem("ip-inspector-session")
      setUser(null)
      window.location.href = "/"
    } catch (error) {
      console.error("[v0] Failed to sign out:", error)
    }
  }

  const getUserInitials = (user: MockUser) => {
    const name = user.name || user.email
    return (
      name
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2) || "U"
    )
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-foreground rounded-md flex items-center justify-center">
              <Shield className="w-5 h-5 text-background" />
            </div>
            <span className="text-xl font-semibold text-foreground">IP Inspector</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {user && (
              <>
                <Link
                  href="/advanced-scan"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Scan className="w-4 h-4" />
                  <span>Escaneo Avanzado</span>
                </Link>
                <Link
                  href="/threat-intel"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span>Inteligencia</span>
                </Link>
                <Link
                  href="/users"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Users className="w-4 h-4" />
                  <span>Gestión</span>
                </Link>
                <Link
                  href="/help"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Ayuda</span>
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {loading ? (
              <div className="w-20 h-10 bg-muted animate-pulse rounded-md" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-muted text-foreground">{getUserInitials(user)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex flex-col space-y-1 p-2">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/account" className="cursor-pointer">
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>Mi Cuenta</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Configuración</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Cerrar Sesión</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors">
                  Iniciar Sesión
                </Link>
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/register">Comenzar</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

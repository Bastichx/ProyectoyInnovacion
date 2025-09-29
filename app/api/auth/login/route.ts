import { type NextRequest, NextResponse } from "next/server"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  company?: string
  role: "admin" | "manager" | "analyst" | "viewer"
  status: "active" | "inactive" | "suspended"
  password: string // Simplified for demo - in production use proper hashing
}

const DEMO_USERS: User[] = [
  {
    id: "1",
    email: "admin@ipinspector.com",
    firstName: "Admin",
    lastName: "User",
    company: "IP Inspector",
    role: "admin",
    status: "active",
    password: "admin123", // In production, this would be hashed
  },
  {
    id: "2",
    email: "analyst@ipinspector.com",
    firstName: "Security",
    lastName: "Analyst",
    company: "IP Inspector",
    role: "analyst",
    status: "active",
    password: "analyst123",
  },
]

// Simple JWT-like token creation without external libraries
function createSimpleToken(payload: any): string {
  const header = { alg: "HS256", typ: "JWT" }
  const encodedHeader = btoa(JSON.stringify(header))
  const encodedPayload = btoa(JSON.stringify(payload))
  const signature = btoa(`${encodedHeader}.${encodedPayload}.secret`)
  return `${encodedHeader}.${encodedPayload}.${signature}`
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    const user = DEMO_USERS.find((u) => u.email === email)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    if (user.status !== "active") {
      return NextResponse.json({ error: "Account is not active" }, { status: 401 })
    }

    // Simple password verification (in production use proper hashing)
    if (password !== user.password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Generate simple token
    const token = createSimpleToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    })

    console.log(`[v0] User logged in: ${email}`)

    // Return user data without password
    const { password: _, ...safeUser } = user

    const response = NextResponse.json({
      success: true,
      user: safeUser,
      token,
    })

    // Set HTTP-only cookie
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60, // 24 hours
    })

    return response
  } catch (error) {
    console.error("[v0] Login API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

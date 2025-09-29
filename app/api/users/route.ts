import { type NextRequest, NextResponse } from "next/server"
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "fs"
import { join } from "path"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  company?: string
  phone?: string
  role: "admin" | "manager" | "analyst" | "viewer"
  status: "active" | "inactive" | "suspended"
  createdAt: string
  lastLogin?: string
  passwordHash: string
}

// Ensure users directory exists
const usersDir = join(process.cwd(), "data", "users")
if (!existsSync(usersDir)) {
  mkdirSync(usersDir, { recursive: true })
}

// Mock users data
const mockUsers: User[] = [
  {
    id: "user_001",
    email: "admin@ipinspector.com",
    firstName: "Admin",
    lastName: "User",
    company: "IP Inspector",
    role: "admin",
    status: "active",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    passwordHash: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hMzBIH.PO", // 'admin123'
  },
  {
    id: "user_002",
    email: "manager@company.com",
    firstName: "Security",
    lastName: "Manager",
    company: "Tech Corp",
    role: "manager",
    status: "active",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    passwordHash: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hMzBIH.PO",
  },
]

function generateUserId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

function saveUsers(users: User[]) {
  const usersFile = join(usersDir, "users.json")
  writeFileSync(usersFile, JSON.stringify(users, null, 2))
}

function loadUsers(): User[] {
  const usersFile = join(usersDir, "users.json")
  if (existsSync(usersFile)) {
    return JSON.parse(readFileSync(usersFile, "utf8"))
  }
  // Initialize with mock data
  saveUsers(mockUsers)
  return mockUsers
}

// Simple password hashing using native crypto
function simpleHash(password: string): string {
  // Simple hash for demo purposes - in production use proper hashing
  const encoder = new TextEncoder()
  const data = encoder.encode(password + "salt_ip_inspector_2024")
  return btoa(String.fromCharCode(...data))
    .replace(/[^a-zA-Z0-9]/g, "")
    .substring(0, 32)
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const role = searchParams.get("role")
    const status = searchParams.get("status")
    const search = searchParams.get("search")

    let users = loadUsers()

    // Filter by role
    if (role && role !== "all") {
      users = users.filter((user) => user.role === role)
    }

    // Filter by status
    if (status && status !== "all") {
      users = users.filter((user) => user.status === status)
    }

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase()
      users = users.filter(
        (user) =>
          user.firstName.toLowerCase().includes(searchLower) ||
          user.lastName.toLowerCase().includes(searchLower) ||
          user.email.toLowerCase().includes(searchLower) ||
          user.company?.toLowerCase().includes(searchLower),
      )
    }

    // Remove password hashes from response
    const safeUsers = users.map(({ passwordHash, ...user }) => user)

    return NextResponse.json({
      users: safeUsers,
      total: safeUsers.length,
    })
  } catch (error) {
    console.error("[v0] Users GET API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json()
    const { email, password, firstName, lastName, company, phone, role = "viewer" } = userData

    // Validation
    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const users = loadUsers()

    // Check if user already exists
    if (users.find((user) => user.email === email)) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 409 })
    }

    const passwordHash = simpleHash(password)

    // Create new user
    const newUser: User = {
      id: generateUserId(),
      email,
      firstName,
      lastName,
      company,
      phone,
      role: role as User["role"],
      status: "active",
      createdAt: new Date().toISOString(),
      passwordHash,
    }

    users.push(newUser)
    saveUsers(users)

    console.log(`[v0] New user created: ${email}`)

    // Return user without password hash
    const { passwordHash: _, ...safeUser } = newUser

    return NextResponse.json({
      success: true,
      user: safeUser,
    })
  } catch (error) {
    console.error("[v0] Users POST API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const userData = await request.json()
    const { id, ...updates } = userData

    if (!id) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const users = loadUsers()
    const userIndex = users.findIndex((user) => user.id === id)

    if (userIndex === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Update user
    users[userIndex] = { ...users[userIndex], ...updates }
    saveUsers(users)

    console.log(`[v0] User updated: ${users[userIndex].email}`)

    // Return updated user without password hash
    const { passwordHash: _, ...safeUser } = users[userIndex]

    return NextResponse.json({
      success: true,
      user: safeUser,
    })
  } catch (error) {
    console.error("[v0] Users PUT API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const users = loadUsers()
    const userIndex = users.findIndex((user) => user.id === id)

    if (userIndex === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const deletedUser = users.splice(userIndex, 1)[0]
    saveUsers(users)

    console.log(`[v0] User deleted: ${deletedUser.email}`)

    return NextResponse.json({
      success: true,
      message: "User deleted successfully",
    })
  } catch (error) {
    console.error("[v0] Users DELETE API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

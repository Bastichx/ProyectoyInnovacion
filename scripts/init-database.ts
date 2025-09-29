import { writeFileSync, existsSync, mkdirSync } from "fs"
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

interface Subscription {
  id: string
  email: string
  targets: string[]
  plan: string
  active: boolean
  lastScan?: string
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

async function initializeDatabase() {
  console.log("[v0] Initializing IP Inspector database...")

  // Create data directories
  const dataDir = join(process.cwd(), "data")
  const dirs = ["users", "scans", "threat-intel", "reports", "subscriptions", "weekly-jobs", "emails"]

  dirs.forEach((dir) => {
    const dirPath = join(dataDir, dir)
    if (!existsSync(dirPath)) {
      mkdirSync(dirPath, { recursive: true })
      console.log(`[v0] Created directory: ${dirPath}`)
    }
  })

  // Initialize users
  const usersFile = join(dataDir, "users", "users.json")
  if (!existsSync(usersFile)) {
    const adminPasswordHash = simpleHash("admin123")
    const managerPasswordHash = simpleHash("manager123")

    const initialUsers: User[] = [
      {
        id: "user_admin_001",
        email: "admin@ipinspector.com",
        firstName: "Admin",
        lastName: "User",
        company: "IP Inspector",
        role: "admin",
        status: "active",
        createdAt: new Date().toISOString(),
        passwordHash: adminPasswordHash,
      },
      {
        id: "user_manager_001",
        email: "manager@company.com",
        firstName: "Security",
        lastName: "Manager",
        company: "Tech Corp",
        role: "manager",
        status: "active",
        createdAt: new Date().toISOString(),
        passwordHash: managerPasswordHash,
      },
    ]

    writeFileSync(usersFile, JSON.stringify(initialUsers, null, 2))
    console.log("[v0] Created initial users database")
    console.log("[v0] Admin credentials: admin@ipinspector.com / admin123")
    console.log("[v0] Manager credentials: manager@company.com / manager123")
  }

  // Initialize subscriptions
  const subscriptionsFile = join(dataDir, "subscriptions", "subscriptions.json")
  if (!existsSync(subscriptionsFile)) {
    const initialSubscriptions: Subscription[] = [
      {
        id: "sub_001",
        email: "admin@ipinspector.com",
        targets: ["192.168.1.1", "example.com"],
        plan: "professional",
        active: true,
        lastScan: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "sub_002",
        email: "manager@company.com",
        targets: ["api.company.com", "10.0.0.1"],
        plan: "enterprise",
        active: true,
        lastScan: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ]

    writeFileSync(subscriptionsFile, JSON.stringify(initialSubscriptions, null, 2))
    console.log("[v0] Created initial subscriptions database")
  }

  // Create sample threat intelligence data
  const threatIntelFile = join(dataDir, "threat-intel", "sample_threats.json")
  if (!existsSync(threatIntelFile)) {
    const sampleThreats = [
      {
        ip: "192.168.1.100",
        reputation: "malicious",
        confidence: 95,
        categories: ["Botnet", "Malware C&C"],
        sources: ["Internal Database", "Community Feed"],
        geolocation: {
          country: "Russia",
          city: "Moscow",
          latitude: 55.7558,
          longitude: 37.6176,
        },
      },
      {
        ip: "10.0.0.1",
        reputation: "suspicious",
        confidence: 75,
        categories: ["Scanning", "Reconnaissance"],
        sources: ["Internal Database"],
        geolocation: {
          country: "China",
          city: "Beijing",
          latitude: 39.9042,
          longitude: 116.4074,
        },
      },
    ]

    writeFileSync(threatIntelFile, JSON.stringify(sampleThreats, null, 2))
    console.log("[v0] Created sample threat intelligence data")
  }

  console.log("[v0] Database initialization completed successfully!")
  console.log("[v0] You can now start using IP Inspector with full backend functionality")
}

// Run initialization
initializeDatabase().catch(console.error)

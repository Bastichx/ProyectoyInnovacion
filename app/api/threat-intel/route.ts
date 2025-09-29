import { type NextRequest, NextResponse } from "next/server"
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "fs"
import { join } from "path"

interface ThreatData {
  ip: string
  reputation: "clean" | "suspicious" | "malicious"
  confidence: number
  lastSeen?: string
  categories: string[]
  sources: string[]
  geolocation?: {
    country: string
    city: string
    latitude: number
    longitude: number
  }
}

// Ensure threat intel directory exists
const threatDir = join(process.cwd(), "data", "threat-intel")
if (!existsSync(threatDir)) {
  mkdirSync(threatDir, { recursive: true })
}

// Mock threat intelligence databases
const maliciousIPs = new Set(["192.168.1.100", "10.0.0.1", "172.16.0.1", "203.0.113.1", "198.51.100.1"])

const suspiciousIPs = new Set(["192.168.1.50", "10.0.0.50", "172.16.0.50", "203.0.113.50"])

// IP geolocation mock data
const geoData: { [key: string]: any } = {
  "8.8.8.8": { country: "United States", city: "Mountain View", latitude: 37.4056, longitude: -122.0775 },
  "1.1.1.1": { country: "Australia", city: "Sydney", latitude: -33.8688, longitude: 151.2093 },
  "208.67.222.222": { country: "United States", city: "San Francisco", latitude: 37.7749, longitude: -122.4194 },
}

function isValidIP(ip: string): boolean {
  const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
  return ipRegex.test(ip)
}

async function lookupThreatIntelligence(ip: string): Promise<ThreatData> {
  console.log(`[v0] Looking up threat intelligence for IP: ${ip}`)

  let reputation: "clean" | "suspicious" | "malicious" = "clean"
  let confidence = 85
  const categories: string[] = []
  const sources = ["Internal Database", "Community Feed"]

  if (maliciousIPs.has(ip)) {
    reputation = "malicious"
    confidence = 95
    categories.push("Botnet", "Malware C&C")
  } else if (suspiciousIPs.has(ip)) {
    reputation = "suspicious"
    confidence = 75
    categories.push("Scanning", "Reconnaissance")
  }

  // Mock geolocation lookup
  const geolocation = geoData[ip] || {
    country: "Unknown",
    city: "Unknown",
    latitude: 0,
    longitude: 0,
  }

  const threatData: ThreatData = {
    ip,
    reputation,
    confidence,
    lastSeen: reputation !== "clean" ? new Date(Date.now() - Math.random() * 86400000 * 7).toISOString() : undefined,
    categories,
    sources,
    geolocation,
  }

  // Save to local cache
  const cacheFile = join(threatDir, `${ip.replace(/\./g, "_")}.json`)
  writeFileSync(cacheFile, JSON.stringify(threatData, null, 2))

  console.log(`[v0] Threat intelligence lookup completed for ${ip}: ${reputation}`)
  return threatData
}

export async function POST(request: NextRequest) {
  try {
    const { ip } = await request.json()

    if (!ip || !isValidIP(ip)) {
      return NextResponse.json({ error: "Invalid IP address" }, { status: 400 })
    }

    const threatData = await lookupThreatIntelligence(ip)

    return NextResponse.json({
      success: true,
      data: threatData,
    })
  } catch (error) {
    console.error("[v0] Threat intel API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "10")

    // Return recent threat intelligence data
    const threatFiles = require("fs").readdirSync(threatDir)
    const recentThreats = threatFiles
      .slice(0, limit)
      .map((file: string) => {
        const filepath = join(threatDir, file)
        return JSON.parse(readFileSync(filepath, "utf8"))
      })
      .filter((data: ThreatData) => data.reputation !== "clean")
      .sort((a, b) => new Date(b.lastSeen || 0).getTime() - new Date(a.lastSeen || 0).getTime())

    return NextResponse.json({
      threats: recentThreats,
      total: recentThreats.length,
    })
  } catch (error) {
    console.error("[v0] Threat intel feed API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

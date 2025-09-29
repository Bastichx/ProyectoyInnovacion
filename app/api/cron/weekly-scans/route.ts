import { type NextRequest, NextResponse } from "next/server"
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "fs"
import { join } from "path"

interface Subscription {
  id: string
  email: string
  targets: string[]
  plan: string
  active: boolean
  lastScan?: string
}

interface WeeklyScanJob {
  id: string
  subscriptionId: string
  targets: string[]
  status: "pending" | "running" | "completed" | "failed"
  startTime?: Date
  endTime?: Date
  results?: any[]
}

// Ensure directories exist
const subsDir = join(process.cwd(), "data", "subscriptions")
const jobsDir = join(process.cwd(), "data", "weekly-jobs")

if (!existsSync(subsDir)) mkdirSync(subsDir, { recursive: true })
if (!existsSync(jobsDir)) mkdirSync(jobsDir, { recursive: true })

// Mock subscription data
const mockSubscriptions: Subscription[] = [
  {
    id: "sub_001",
    email: "admin@company.com",
    targets: ["192.168.1.1", "company.com"],
    plan: "professional",
    active: true,
    lastScan: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "sub_002",
    email: "security@startup.io",
    targets: ["api.startup.io", "10.0.0.1"],
    plan: "enterprise",
    active: true,
    lastScan: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

async function performWeeklyScan(subscription: Subscription): Promise<any[]> {
  console.log(`[v0] Starting weekly scan for subscription ${subscription.id}`)

  const results = []

  for (const target of subscription.targets) {
    try {
      // Call our scan API
      const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target,
          scanType: "comprehensive",
          userId: subscription.id,
        }),
      })

      if (response.ok) {
        const scanResult = await response.json()
        results.push(scanResult)
        console.log(`[v0] Weekly scan completed for target ${target}`)
      } else {
        console.error(`[v0] Weekly scan failed for target ${target}`)
        results.push({ target, error: "Scan failed" })
      }

      // Add delay between scans to avoid overwhelming the system
      await new Promise((resolve) => setTimeout(resolve, 5000))
    } catch (error) {
      console.error(`[v0] Error scanning target ${target}:`, error)
      results.push({ target, error: error.message })
    }
  }

  return results
}

async function sendWeeklyReport(subscription: Subscription, results: any[]) {
  console.log(`[v0] Sending weekly report to ${subscription.email}`)

  // Mock email sending - in production, integrate with email service
  const report = {
    to: subscription.email,
    subject: `Weekly Security Scan Report - ${new Date().toLocaleDateString()}`,
    body: `
      Weekly Security Scan Report
      
      Subscription: ${subscription.plan.toUpperCase()}
      Targets Scanned: ${subscription.targets.join(", ")}
      Scan Date: ${new Date().toLocaleDateString()}
      
      Summary:
      ${results
        .map(
          (result) => `
        Target: ${result.target}
        Status: ${result.error ? "Failed" : "Success"}
        Open Ports: ${result.openPorts || 0}
        Total Ports: ${result.totalPorts || 0}
      `,
        )
        .join("\n")}
      
      For detailed results, please visit your dashboard.
      
      Best regards,
      IP Inspector Security Team
    `,
  }

  // Save email to local storage (mock)
  const emailFile = join(process.cwd(), "data", "emails", `report_${subscription.id}_${Date.now()}.json`)
  const emailDir = join(process.cwd(), "data", "emails")
  if (!existsSync(emailDir)) mkdirSync(emailDir, { recursive: true })

  writeFileSync(emailFile, JSON.stringify(report, null, 2))
  console.log(`[v0] Weekly report saved for ${subscription.email}`)
}

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Starting weekly scan cron job")

    // Get active subscriptions
    const activeSubscriptions = mockSubscriptions.filter((sub) => sub.active)
    console.log(`[v0] Found ${activeSubscriptions.length} active subscriptions`)

    const jobs: WeeklyScanJob[] = []

    for (const subscription of activeSubscriptions) {
      // Check if it's time for weekly scan (7 days since last scan)
      const lastScan = subscription.lastScan ? new Date(subscription.lastScan) : new Date(0)
      const daysSinceLastScan = (Date.now() - lastScan.getTime()) / (1000 * 60 * 60 * 24)

      if (daysSinceLastScan >= 7) {
        console.log(`[v0] Creating weekly scan job for subscription ${subscription.id}`)

        const job: WeeklyScanJob = {
          id: `job_${subscription.id}_${Date.now()}`,
          subscriptionId: subscription.id,
          targets: subscription.targets,
          status: "pending",
          startTime: new Date(),
        }

        jobs.push(job)

        // Save job
        const jobFile = join(jobsDir, `${job.id}.json`)
        writeFileSync(jobFile, JSON.stringify(job, null, 2))

        // Execute scan in background
        setImmediate(async () => {
          try {
            job.status = "running"
            writeFileSync(jobFile, JSON.stringify(job, null, 2))

            const results = await performWeeklyScan(subscription)

            job.status = "completed"
            job.endTime = new Date()
            job.results = results
            writeFileSync(jobFile, JSON.stringify(job, null, 2))

            // Send report
            await sendWeeklyReport(subscription, results)

            // Update subscription last scan time
            subscription.lastScan = new Date().toISOString()

            console.log(`[v0] Weekly scan job completed for subscription ${subscription.id}`)
          } catch (error) {
            console.error(`[v0] Weekly scan job failed for subscription ${subscription.id}:`, error)
            job.status = "failed"
            job.endTime = new Date()
            writeFileSync(jobFile, JSON.stringify(job, null, 2))
          }
        })
      } else {
        console.log(
          `[v0] Skipping subscription ${subscription.id} - last scan was ${daysSinceLastScan.toFixed(1)} days ago`,
        )
      }
    }

    return NextResponse.json({
      success: true,
      message: `Weekly scan cron job executed`,
      jobsCreated: jobs.length,
      jobs: jobs.map((job) => ({
        id: job.id,
        subscriptionId: job.subscriptionId,
        targets: job.targets,
        status: job.status,
      })),
    })
  } catch (error) {
    console.error("[v0] Weekly scan cron job error:", error)
    return NextResponse.json({ error: "Cron job execution failed" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    // Return status of recent weekly scan jobs
    const jobFiles = require("fs").readdirSync(jobsDir)
    const recentJobs = jobFiles
      .slice(-10) // Last 10 jobs
      .map((file: string) => {
        const filepath = join(jobsDir, file)
        return JSON.parse(readFileSync(filepath, "utf8"))
      })
      .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime())

    return NextResponse.json({
      recentJobs,
      total: jobFiles.length,
    })
  } catch (error) {
    console.error("[v0] Weekly jobs status API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

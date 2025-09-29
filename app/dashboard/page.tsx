"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  AlertTriangle,
  Activity,
  Clock,
  Target,
  TrendingUp,
  Eye,
  Download,
  Calendar,
  Database,
  CheckCircle,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

// Mock data for dashboard
const scanHistory = [
  { date: "2024-01-15", scans: 12, vulnerabilities: 8, critical: 2 },
  { date: "2024-01-16", scans: 15, vulnerabilities: 6, critical: 1 },
  { date: "2024-01-17", scans: 18, vulnerabilities: 12, critical: 3 },
  { date: "2024-01-18", scans: 22, vulnerabilities: 9, critical: 2 },
  { date: "2024-01-19", scans: 25, vulnerabilities: 15, critical: 4 },
  { date: "2024-01-20", scans: 20, vulnerabilities: 7, critical: 1 },
  { date: "2024-01-21", scans: 28, vulnerabilities: 11, critical: 2 },
]

const vulnerabilityTypes = [
  { name: "SQL Injection", value: 35, color: "#ef4444" },
  { name: "XSS", value: 28, color: "#f97316" },
  { name: "CSRF", value: 20, color: "#eab308" },
  { name: "Open Ports", value: 17, color: "#3b82f6" },
]

const recentScans = [
  { id: 1, target: "192.168.1.100", time: "2 min ago", status: "completed", vulnerabilities: 3, critical: 1 },
  { id: 2, target: "example.com", time: "15 min ago", status: "completed", vulnerabilities: 0, critical: 0 },
  { id: 3, target: "10.0.0.50", time: "1 hour ago", status: "completed", vulnerabilities: 7, critical: 2 },
  { id: 4, target: "testsite.org", time: "2 hours ago", status: "running", vulnerabilities: 0, critical: 0 },
  { id: 5, target: "192.168.1.200", time: "3 hours ago", status: "completed", vulnerabilities: 12, critical: 4 },
]

const threatIntelligence = [
  { ip: "203.0.113.45", threat: "Malware C&C", severity: "critical", country: "Unknown", lastSeen: "2 hours ago" },
  { ip: "198.51.100.23", threat: "Botnet", severity: "high", country: "Russia", lastSeen: "4 hours ago" },
  { ip: "192.0.2.156", threat: "Phishing", severity: "medium", country: "China", lastSeen: "6 hours ago" },
  { ip: "203.0.113.78", threat: "Spam", severity: "low", country: "Brazil", lastSeen: "8 hours ago" },
]

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Security Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                {currentTime.toLocaleDateString()} - {currentTime.toLocaleTimeString()}
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button size="sm">
                <Target className="w-4 h-4 mr-2" />
                New Scan
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">1,247</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+12%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Vulnerabilities Found</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">89</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-red-500">+3</span> new this week
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-500">12</div>
                <p className="text-xs text-muted-foreground">Requires immediate attention</p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Security Score</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-500">87%</div>
                <Progress value={87} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-card/50 backdrop-blur-sm">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="scans">Recent Scans</TabsTrigger>
              <TabsTrigger value="threats">Threat Intel</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Scan Activity Chart */}
                <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <CardTitle>Scan Activity (Last 7 Days)</CardTitle>
                    <CardDescription>Daily scan volume and vulnerability detection</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={scanHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="scans"
                          stackId="1"
                          stroke="#3b82f6"
                          fill="#3b82f6"
                          fillOpacity={0.3}
                        />
                        <Area
                          type="monotone"
                          dataKey="vulnerabilities"
                          stackId="2"
                          stroke="#ef4444"
                          fill="#ef4444"
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Vulnerability Distribution */}
                <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <CardTitle>Vulnerability Types</CardTitle>
                    <CardDescription>Distribution of detected vulnerabilities</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={vulnerabilityTypes}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={120}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {vulnerabilityTypes.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle>Recent Scan Activity</CardTitle>
                  <CardDescription>Latest security scans and their results</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentScans.slice(0, 5).map((scan) => (
                      <div
                        key={scan.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            {scan.status === "completed" ? (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            ) : (
                              <Clock className="w-5 h-5 text-blue-500" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{scan.target}</p>
                            <p className="text-sm text-muted-foreground">{scan.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge variant={scan.status === "completed" ? "default" : "secondary"}>{scan.status}</Badge>
                          {scan.vulnerabilities > 0 && (
                            <div className="flex gap-2">
                              <Badge variant="destructive">{scan.critical} Critical</Badge>
                              <Badge variant="outline">{scan.vulnerabilities} Total</Badge>
                            </div>
                          )}
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="threats" className="space-y-6">
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle>Threat Intelligence Feed</CardTitle>
                  <CardDescription>Real-time threat intelligence from global sources</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {threatIntelligence.map((threat, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5 text-red-500" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{threat.ip}</p>
                            <p className="text-sm text-muted-foreground">
                              {threat.threat} • {threat.country}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge
                            variant={
                              threat.severity === "critical"
                                ? "destructive"
                                : threat.severity === "high"
                                  ? "destructive"
                                  : threat.severity === "medium"
                                    ? "default"
                                    : "secondary"
                            }
                          >
                            {threat.severity}
                          </Badge>
                          <p className="text-sm text-muted-foreground">{threat.lastSeen}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <CardTitle>Vulnerability Trends</CardTitle>
                    <CardDescription>Critical vulnerabilities over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={scanHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Line type="monotone" dataKey="critical" stroke="#ef4444" strokeWidth={3} />
                        <Line type="monotone" dataKey="vulnerabilities" stroke="#f97316" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <CardTitle>Scan Performance</CardTitle>
                    <CardDescription>Daily scan volume comparison</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={scanHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="scans" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle>Generate Reports</CardTitle>
                  <CardDescription>Create detailed security reports for your scans</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button className="h-24 flex flex-col gap-2">
                      <Download className="w-6 h-6" />
                      <span>Executive Summary</span>
                    </Button>
                    <Button variant="outline" className="h-24 flex flex-col gap-2 bg-transparent">
                      <Database className="w-6 h-6" />
                      <span>Technical Report</span>
                    </Button>
                    <Button variant="outline" className="h-24 flex flex-col gap-2 bg-transparent">
                      <Calendar className="w-6 h-6" />
                      <span>Compliance Report</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

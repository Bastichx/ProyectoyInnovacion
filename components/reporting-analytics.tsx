"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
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
import {
  FileText,
  Download,
  CalendarIcon,
  TrendingUp,
  BarChart3,
  FileSpreadsheet,
  Mail,
  Clock,
  Eye,
  Settings,
  AlertTriangle,
  Shield,
  Target,
} from "lucide-react"
import { format } from "date-fns"

interface Report {
  id: string
  name: string
  type: "executive" | "technical" | "compliance" | "custom"
  status: "generating" | "completed" | "failed" | "scheduled"
  createdAt: Date
  size: string
  format: "pdf" | "csv" | "json" | "xlsx"
  progress?: number
}

interface AnalyticsData {
  date: string
  scans: number
  vulnerabilities: number
  critical: number
  high: number
  medium: number
  low: number
}

const mockReports: Report[] = [
  {
    id: "1",
    name: "Monthly Security Report - January 2024",
    type: "executive",
    status: "completed",
    createdAt: new Date("2024-01-21T10:30:00"),
    size: "2.4 MB",
    format: "pdf",
  },
  {
    id: "2",
    name: "Vulnerability Assessment - Critical Systems",
    type: "technical",
    status: "completed",
    createdAt: new Date("2024-01-20T14:15:00"),
    size: "5.8 MB",
    format: "pdf",
  },
  {
    id: "3",
    name: "Compliance Audit Report Q1 2024",
    type: "compliance",
    status: "generating",
    createdAt: new Date("2024-01-21T16:00:00"),
    size: "Generating...",
    format: "pdf",
    progress: 65,
  },
  {
    id: "4",
    name: "Network Scan Data Export",
    type: "custom",
    status: "completed",
    createdAt: new Date("2024-01-19T09:45:00"),
    size: "12.3 MB",
    format: "csv",
  },
]

const analyticsData: AnalyticsData[] = [
  { date: "2024-01-15", scans: 45, vulnerabilities: 23, critical: 3, high: 8, medium: 9, low: 3 },
  { date: "2024-01-16", scans: 52, vulnerabilities: 31, critical: 5, high: 12, medium: 10, low: 4 },
  { date: "2024-01-17", scans: 38, vulnerabilities: 19, critical: 2, high: 6, medium: 8, low: 3 },
  { date: "2024-01-18", scans: 67, vulnerabilities: 42, critical: 7, high: 15, medium: 14, low: 6 },
  { date: "2024-01-19", scans: 59, vulnerabilities: 35, critical: 4, high: 11, medium: 13, low: 7 },
  { date: "2024-01-20", scans: 73, vulnerabilities: 48, critical: 8, high: 18, medium: 15, low: 7 },
  { date: "2024-01-21", scans: 61, vulnerabilities: 29, critical: 3, high: 9, medium: 12, low: 5 },
]

const vulnerabilityDistribution = [
  { name: "Critical", value: 32, color: "#ef4444" },
  { name: "High", value: 79, color: "#f97316" },
  { name: "Medium", value: 81, color: "#eab308" },
  { name: "Low", value: 35, color: "#3b82f6" },
]

export function ReportingAnalytics() {
  const [activeTab, setActiveTab] = useState("reports")
  const [reports, setReports] = useState<Report[]>(mockReports)
  const [selectedDateRange, setSelectedDateRange] = useState<{ from: Date; to: Date }>({
    from: new Date(2024, 0, 15),
    to: new Date(2024, 0, 21),
  })
  const [reportType, setReportType] = useState("executive")
  const [reportFormat, setReportFormat] = useState("pdf")
  const [isGenerating, setIsGenerating] = useState(false)

  const generateReport = async () => {
    setIsGenerating(true)

    const newReport: Report = {
      id: `report-${Date.now()}`,
      name: `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report - ${format(new Date(), "MMM yyyy")}`,
      type: reportType as any,
      status: "generating",
      createdAt: new Date(),
      size: "Generating...",
      format: reportFormat as any,
      progress: 0,
    }

    setReports([newReport, ...reports])

    // Simulate report generation
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      setReports((prev) => prev.map((report) => (report.id === newReport.id ? { ...report, progress: i } : report)))
    }

    // Complete report
    setReports((prev) =>
      prev.map((report) =>
        report.id === newReport.id ? { ...report, status: "completed", size: "3.2 MB", progress: undefined } : report,
      ),
    )

    setIsGenerating(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "generating":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "failed":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "scheduled":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "executive":
        return <TrendingUp className="w-4 h-4" />
      case "technical":
        return <Settings className="w-4 h-4" />
      case "compliance":
        return <Shield className="w-4 h-4" />
      case "custom":
        return <Target className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "pdf":
        return <FileText className="w-4 h-4 text-red-500" />
      case "csv":
        return <FileSpreadsheet className="w-4 h-4 text-green-500" />
      case "xlsx":
        return <FileSpreadsheet className="w-4 h-4 text-blue-500" />
      case "json":
        return <FileText className="w-4 h-4 text-purple-500" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Reports & Analytics</h2>
          <p className="text-muted-foreground">Generate reports and analyze security trends</p>
        </div>
        <Badge variant="outline" className="bg-purple-500/10 text-purple-500 border-purple-500/20">
          <BarChart3 className="w-3 h-3 mr-1" />
          Analytics Engine
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Report Generation */}
            <Card className="lg:col-span-2 bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-500" />
                  Generate New Report
                </CardTitle>
                <CardDescription>Create custom security reports and exports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Report Type</label>
                    <Select value={reportType} onValueChange={setReportType}>
                      <SelectTrigger className="bg-input/70 backdrop-blur-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="executive">Executive Summary</SelectItem>
                        <SelectItem value="technical">Technical Report</SelectItem>
                        <SelectItem value="compliance">Compliance Audit</SelectItem>
                        <SelectItem value="custom">Custom Report</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Format</label>
                    <Select value={reportFormat} onValueChange={setReportFormat}>
                      <SelectTrigger className="bg-input/70 backdrop-blur-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF Document</SelectItem>
                        <SelectItem value="csv">CSV Export</SelectItem>
                        <SelectItem value="xlsx">Excel Spreadsheet</SelectItem>
                        <SelectItem value="json">JSON Data</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Date Range</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start bg-input/70 backdrop-blur-sm">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDateRange.from && selectedDateRange.to
                          ? `${format(selectedDateRange.from, "MMM dd")} - ${format(selectedDateRange.to, "MMM dd, yyyy")}`
                          : "Select date range"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="range"
                        selected={selectedDateRange}
                        onSelect={(range: any) => range && setSelectedDateRange(range)}
                        numberOfMonths={2}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Include Sections</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      "Executive Summary",
                      "Vulnerability Details",
                      "Risk Assessment",
                      "Recommendations",
                      "Scan History",
                      "Threat Intelligence",
                    ].map((section) => (
                      <div key={section} className="flex items-center space-x-2">
                        <Checkbox id={section} defaultChecked />
                        <label htmlFor={section} className="text-sm">
                          {section}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button onClick={generateReport} disabled={isGenerating} className="w-full">
                  {isGenerating ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Generating Report...
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4 mr-2" />
                      Generate Report
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-500" />
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Reports</span>
                    <span className="font-semibold">{reports.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">This Month</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Scheduled</span>
                    <span className="font-semibold">3</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Storage Used</span>
                    <span className="font-semibold">45.2 MB</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="text-sm font-medium mb-3">Popular Formats</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">PDF</span>
                      <Badge variant="secondary" className="text-xs">
                        68%
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">CSV</span>
                      <Badge variant="secondary" className="text-xs">
                        22%
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Excel</span>
                      <Badge variant="secondary" className="text-xs">
                        10%
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Reports List */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>View and download your security reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50 hover:bg-background/80 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(report.type)}
                        {getFormatIcon(report.format)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{report.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {report.createdAt.toLocaleDateString()} • {report.size}
                        </p>
                        {report.progress !== undefined && (
                          <div className="mt-2">
                            <Progress value={report.progress} className="w-48" />
                            <p className="text-xs text-muted-foreground mt-1">{report.progress}% complete</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className={getStatusColor(report.status)}>
                        {report.status}
                      </Badge>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        {report.status === "completed" && (
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <Mail className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Scan Activity */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Scan Activity Trends</CardTitle>
                <CardDescription>Daily scan volume and vulnerability detection</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={analyticsData}>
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
                <CardTitle>Vulnerability Severity</CardTitle>
                <CardDescription>Distribution by risk level</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={vulnerabilityDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {vulnerabilityDistribution.map((entry, index) => (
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

          {/* Detailed Analytics */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Vulnerability Trends by Severity</CardTitle>
              <CardDescription>Track critical and high-risk vulnerabilities over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={analyticsData}>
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
                  <Legend />
                  <Line type="monotone" dataKey="critical" stroke="#ef4444" strokeWidth={3} name="Critical" />
                  <Line type="monotone" dataKey="high" stroke="#f97316" strokeWidth={2} name="High" />
                  <Line type="monotone" dataKey="medium" stroke="#eab308" strokeWidth={2} name="Medium" />
                  <Line type="monotone" dataKey="low" stroke="#3b82f6" strokeWidth={2} name="Low" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Risk Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Critical Issues</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">+15%</span>
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">High Risk</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">-8%</span>
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Medium Risk</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">+3%</span>
                      <TrendingUp className="w-4 h-4 text-yellow-500" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Low Risk</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">-12%</span>
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Scan Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Avg. Scan Time</span>
                    <span className="text-sm font-medium">2.3 min</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Success Rate</span>
                    <span className="text-sm font-medium text-green-500">98.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Targets Scanned</span>
                    <span className="text-sm font-medium">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Data Processed</span>
                    <span className="text-sm font-medium">45.2 GB</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Top Vulnerabilities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">SQL Injection</span>
                    <Badge variant="destructive" className="text-xs">
                      45
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">XSS</span>
                    <Badge variant="destructive" className="text-xs">
                      32
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Open Ports</span>
                    <Badge className="text-xs">28</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Weak Passwords</span>
                    <Badge className="text-xs">19</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-6">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-500" />
                Scheduled Reports
              </CardTitle>
              <CardDescription>Automated report generation and delivery</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "Weekly Executive Summary",
                    schedule: "Every Monday at 9:00 AM",
                    recipients: "executives@company.com",
                    format: "PDF",
                    status: "active",
                  },
                  {
                    name: "Monthly Compliance Report",
                    schedule: "1st of every month",
                    recipients: "compliance@company.com",
                    format: "PDF + CSV",
                    status: "active",
                  },
                  {
                    name: "Daily Threat Intelligence",
                    schedule: "Daily at 6:00 AM",
                    recipients: "security-team@company.com",
                    format: "JSON",
                    status: "paused",
                  },
                ].map((scheduled, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50"
                  >
                    <div>
                      <p className="font-medium text-foreground">{scheduled.name}</p>
                      <p className="text-sm text-muted-foreground">{scheduled.schedule}</p>
                      <p className="text-xs text-muted-foreground">
                        {scheduled.recipients} • {scheduled.format}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={
                          scheduled.status === "active"
                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                            : "bg-gray-500/10 text-gray-500 border-gray-500/20"
                        }
                      >
                        {scheduled.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

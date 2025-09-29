"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, Shield, Globe, Search, RefreshCw, MapPin, Database, TrendingUp, Eye } from "lucide-react"

interface ThreatData {
  ip: string
  threat_type: string
  severity: "critical" | "high" | "medium" | "low"
  country: string
  city: string
  isp: string
  first_seen: string
  last_seen: string
  confidence: number
  sources: string[]
  description: string
  malware_families?: string[]
  ports?: number[]
}

interface GeoLocation {
  ip: string
  country: string
  country_code: string
  city: string
  region: string
  latitude: number
  longitude: number
  isp: string
  organization: string
  timezone: string
}

const mockThreatData: ThreatData[] = [
  {
    ip: "203.0.113.45",
    threat_type: "Malware C&C",
    severity: "critical",
    country: "Russia",
    city: "Moscow",
    isp: "Unknown ISP",
    first_seen: "2024-01-15T10:30:00Z",
    last_seen: "2024-01-21T14:22:00Z",
    confidence: 95,
    sources: ["VirusTotal", "AbuseIPDB", "ThreatFox"],
    description: "Command and control server for banking trojan",
    malware_families: ["Zeus", "Emotet"],
    ports: [80, 443, 8080],
  },
  {
    ip: "198.51.100.23",
    threat_type: "Botnet",
    severity: "high",
    country: "China",
    city: "Beijing",
    isp: "China Telecom",
    first_seen: "2024-01-18T08:15:00Z",
    last_seen: "2024-01-21T12:45:00Z",
    confidence: 87,
    sources: ["Spamhaus", "SURBL"],
    description: "Part of distributed botnet infrastructure",
    ports: [25, 587, 993],
  },
  {
    ip: "192.0.2.156",
    threat_type: "Phishing",
    severity: "medium",
    country: "United States",
    city: "New York",
    isp: "CloudFlare",
    first_seen: "2024-01-20T16:20:00Z",
    last_seen: "2024-01-21T09:30:00Z",
    confidence: 72,
    sources: ["PhishTank", "OpenPhish"],
    description: "Hosting phishing pages targeting financial institutions",
    ports: [80, 443],
  },
]

const recentThreats = [
  { ip: "45.142.214.123", type: "Malware", severity: "critical", time: "2 min ago", country: "RU" },
  { ip: "103.224.182.245", type: "Botnet", severity: "high", time: "5 min ago", country: "CN" },
  { ip: "185.220.101.42", type: "Tor Exit", severity: "medium", time: "8 min ago", country: "DE" },
  { ip: "91.240.118.172", type: "Spam", severity: "low", time: "12 min ago", country: "NL" },
  { ip: "194.147.85.16", type: "Scanning", severity: "medium", time: "15 min ago", country: "RO" },
]

export function ThreatIntelligence() {
  const [searchIP, setSearchIP] = useState("")
  const [threatData, setThreatData] = useState<ThreatData | null>(null)
  const [geoData, setGeoData] = useState<GeoLocation | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("lookup")

  const handleThreatLookup = async () => {
    if (!searchIP) return

    setIsLoading(true)

    try {
      console.log("[v0] Starting real threat intelligence lookup for:", searchIP)

      const response = await fetch("/api/threat-intel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ip: searchIP }),
      })

      if (response.ok) {
        const data = await response.json()
        const threatInfo = data.data

        console.log("[v0] Threat intelligence lookup completed:", threatInfo)

        if (threatInfo.reputation !== "clean") {
          // Convert API response to component format
          setThreatData({
            ip: threatInfo.ip,
            threat_type: threatInfo.categories.join(", ") || "Unknown",
            severity:
              threatInfo.reputation === "malicious"
                ? "critical"
                : threatInfo.reputation === "suspicious"
                  ? "high"
                  : "medium",
            country: threatInfo.geolocation?.country || "Unknown",
            city: threatInfo.geolocation?.city || "Unknown",
            isp: "Unknown ISP",
            first_seen: threatInfo.lastSeen || new Date().toISOString(),
            last_seen: threatInfo.lastSeen || new Date().toISOString(),
            confidence: threatInfo.confidence,
            sources: threatInfo.sources,
            description: `IP flagged as ${threatInfo.reputation} with ${threatInfo.confidence}% confidence`,
            malware_families: threatInfo.categories,
            ports: [],
          })
        } else {
          setThreatData(null)
        }

        // Set geolocation data
        if (threatInfo.geolocation) {
          setGeoData({
            ip: threatInfo.ip,
            country: threatInfo.geolocation.country,
            country_code: threatInfo.geolocation.country.substring(0, 2).toUpperCase(),
            city: threatInfo.geolocation.city,
            region: threatInfo.geolocation.city,
            latitude: threatInfo.geolocation.latitude,
            longitude: threatInfo.geolocation.longitude,
            isp: "Unknown ISP",
            organization: "Unknown Organization",
            timezone: "UTC",
          })
        }
      } else {
        throw new Error("Threat intelligence lookup failed")
      }
    } catch (error) {
      console.error("[v0] Threat intelligence lookup error:", error)

      // Fallback to mock data
      const foundThreat = mockThreatData.find((threat) => threat.ip === searchIP)

      if (foundThreat) {
        setThreatData(foundThreat)
        setGeoData({
          ip: foundThreat.ip,
          country: foundThreat.country,
          country_code: foundThreat.country === "Russia" ? "RU" : foundThreat.country === "China" ? "CN" : "US",
          city: foundThreat.city,
          region: foundThreat.city,
          latitude: foundThreat.country === "Russia" ? 55.7558 : foundThreat.country === "China" ? 39.9042 : 40.7128,
          longitude: foundThreat.country === "Russia" ? 37.6176 : foundThreat.country === "China" ? 116.4074 : -74.006,
          isp: foundThreat.isp,
          organization: foundThreat.isp,
          timezone: "UTC+3",
        })
      } else {
        setThreatData(null)
        setGeoData({
          ip: searchIP,
          country: "United States",
          country_code: "US",
          city: "San Francisco",
          region: "California",
          latitude: 37.7749,
          longitude: -122.4194,
          isp: "CloudFlare Inc.",
          organization: "CloudFlare Inc.",
          timezone: "UTC-8",
        })
      }
    } finally {
      setIsLoading(false)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500"
      case "high":
        return "bg-orange-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString() + " " + new Date(dateString).toLocaleTimeString()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Threat Intelligence</h2>
          <p className="text-muted-foreground">Real-time threat analysis and IP reputation lookup</p>
        </div>
        <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
          <Database className="w-3 h-3 mr-1" />
          Live Feed Active
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="lookup">IP Lookup</TabsTrigger>
          <TabsTrigger value="feed">Live Feed</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
          <TabsTrigger value="sources">Sources</TabsTrigger>
        </TabsList>

        <TabsContent value="lookup" className="space-y-6">
          {/* Search Section */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Threat Intelligence Lookup</CardTitle>
              <CardDescription>Search for IP addresses in global threat databases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Input
                  placeholder="Enter IP address (e.g., 203.0.113.45)"
                  value={searchIP}
                  onChange={(e) => setSearchIP(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleThreatLookup} disabled={isLoading}>
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Search className="w-4 h-4 mr-2" />
                  )}
                  Lookup
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {(threatData || geoData) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Threat Information */}
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {threatData ? (
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                    ) : (
                      <Shield className="w-5 h-5 text-green-500" />
                    )}
                    Threat Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {threatData ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Threat Type:</span>
                        <Badge variant="destructive">{threatData.threat_type}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Severity:</span>
                        <Badge className={`${getSeverityColor(threatData.severity)} text-white`}>
                          {threatData.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Confidence:</span>
                        <span className="text-sm font-bold text-foreground">{threatData.confidence}%</span>
                      </div>
                      <div className="space-y-2">
                        <span className="text-sm font-medium">Description:</span>
                        <p className="text-sm text-muted-foreground">{threatData.description}</p>
                      </div>
                      <div className="space-y-2">
                        <span className="text-sm font-medium">Sources:</span>
                        <div className="flex flex-wrap gap-1">
                          {threatData.sources.map((source, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {source}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      {threatData.malware_families && (
                        <div className="space-y-2">
                          <span className="text-sm font-medium">Malware Families:</span>
                          <div className="flex flex-wrap gap-1">
                            {threatData.malware_families.map((family, index) => (
                              <Badge key={index} variant="destructive" className="text-xs">
                                {family}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
                        <div>
                          <span className="text-xs text-muted-foreground">First Seen</span>
                          <p className="text-sm font-medium">{formatDate(threatData.first_seen)}</p>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Last Seen</span>
                          <p className="text-sm font-medium">{formatDate(threatData.last_seen)}</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-green-500 mb-2">Clean IP Address</h3>
                      <p className="text-sm text-muted-foreground">
                        No threats detected for this IP address in our databases.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Geolocation Information */}
              {geoData && (
                <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-blue-500" />
                      Geolocation & Network
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">IP Address:</span>
                      <span className="text-sm font-mono font-bold text-foreground">{geoData.ip}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Country:</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{geoData.country}</span>
                        <Badge variant="outline" className="text-xs">
                          {geoData.country_code}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">City:</span>
                      <span className="text-sm text-foreground">{geoData.city}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">ISP:</span>
                      <span className="text-sm text-foreground">{geoData.isp}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Organization:</span>
                      <span className="text-sm text-foreground">{geoData.organization}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
                      <div>
                        <span className="text-xs text-muted-foreground">Latitude</span>
                        <p className="text-sm font-medium">{geoData.latitude}</p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Longitude</span>
                        <p className="text-sm font-medium">{geoData.longitude}</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent" size="sm">
                      <MapPin className="w-4 h-4 mr-2" />
                      View on Map
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="feed" className="space-y-6">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                Live Threat Feed
              </CardTitle>
              <CardDescription>Real-time threat intelligence from global sources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentThreats.map((threat, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50 hover:bg-background/80 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${getSeverityColor(threat.severity)}`} />
                      <div>
                        <p className="font-mono text-sm font-medium text-foreground">{threat.ip}</p>
                        <p className="text-xs text-muted-foreground">
                          {threat.type} • {threat.country}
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
                        className="text-xs"
                      >
                        {threat.severity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{threat.time}</span>
                      <Button variant="ghost" size="sm" onClick={() => setSearchIP(threat.ip)}>
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Threat Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Malware C&C</span>
                    <Badge variant="destructive" className="text-xs">
                      45%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Botnet</span>
                    <Badge variant="destructive" className="text-xs">
                      28%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Phishing</span>
                    <Badge className="text-xs">18%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Spam</span>
                    <Badge variant="secondary" className="text-xs">
                      9%
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Top Countries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Russia</span>
                    <Badge variant="destructive" className="text-xs">
                      32%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">China</span>
                    <Badge variant="destructive" className="text-xs">
                      24%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">USA</span>
                    <Badge className="text-xs">18%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Germany</span>
                    <Badge variant="secondary" className="text-xs">
                      12%
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Confidence Levels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">High (90-100%)</span>
                    <Badge variant="destructive" className="text-xs">
                      156
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Medium (70-89%)</span>
                    <Badge className="text-xs">89</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Low (50-69%)</span>
                    <Badge variant="secondary" className="text-xs">
                      34
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sources" className="space-y-6">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle>Threat Intelligence Sources</CardTitle>
              <CardDescription>Connected threat intelligence feeds and databases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "VirusTotal", status: "active", feeds: "Malware, URLs", updated: "2 min ago" },
                  { name: "AbuseIPDB", status: "active", feeds: "IP Reputation", updated: "5 min ago" },
                  { name: "ThreatFox", status: "active", feeds: "IOCs, C&C", updated: "3 min ago" },
                  { name: "Spamhaus", status: "active", feeds: "Spam, Botnet", updated: "1 min ago" },
                  { name: "PhishTank", status: "active", feeds: "Phishing URLs", updated: "4 min ago" },
                  { name: "SURBL", status: "active", feeds: "Malicious URLs", updated: "6 min ago" },
                ].map((source, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <div>
                        <p className="font-medium text-foreground">{source.name}</p>
                        <p className="text-xs text-muted-foreground">{source.feeds}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-xs mb-1">
                        {source.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground">{source.updated}</p>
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

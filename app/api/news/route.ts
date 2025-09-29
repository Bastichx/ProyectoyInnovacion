import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Using NewsAPI.org - you would need to add NEWSAPI_KEY to environment variables
    // For now, we'll return mock data since we don't have the API key configured
    const mockResponse = {
      articles: [
        {
          title: "Critical Zero-Day Vulnerability Found in Enterprise Network Systems",
          description:
            "Security researchers have identified a critical zero-day vulnerability affecting millions of corporate network devices worldwide.",
          url: "https://example.com/news/1",
          publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          source: { name: "CyberSecurity Today" },
          urlToImage: null,
        },
        {
          title: "Ransomware Attacks on Critical Infrastructure Surge 300%",
          description:
            "Cybercriminals are intensifying their efforts against sectors like energy, healthcare, and transportation.",
          url: "https://example.com/news/2",
          publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          source: { name: "InfoSec News" },
          urlToImage: null,
        },
        {
          title: "New Firewall Evasion Techniques Detected in APT Campaigns",
          description:
            "Advanced persistent threat groups are using sophisticated methods to bypass traditional defenses.",
          url: "https://example.com/news/3",
          publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
          source: { name: "Threat Intelligence" },
          urlToImage: null,
        },
        {
          title: "Critical Security Update Released for Apache Web Servers",
          description: "Immediate patching recommended to prevent remote code execution attacks.",
          url: "https://example.com/news/4",
          publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
          source: { name: "Security Alerts" },
          urlToImage: null,
        },
        {
          title: "AI-Powered Phishing Attacks Become More Sophisticated",
          description: "Attackers are using artificial intelligence to create highly personalized phishing messages.",
          url: "https://example.com/news/5",
          publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
          source: { name: "AI Security Watch" },
          urlToImage: null,
        },
        {
          title: "Massive Botnet Dismantled by International Operation",
          description:
            "Authorities from multiple countries collaborated to dismantle a network of over 100,000 compromised devices.",
          url: "https://example.com/news/6",
          publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          source: { name: "Law Enforcement Today" },
          urlToImage: null,
        },
      ],
    }

    return NextResponse.json(mockResponse)
  } catch (error) {
    console.error("[v0] Error fetching news:", error)
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 })
  }
}

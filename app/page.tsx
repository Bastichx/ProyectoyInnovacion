import { IPScanner } from "@/components/ip-scanner"
import { FeatureSection } from "@/components/feature-section"
import { StatsSection } from "@/components/stats-section"
import { SecurityInsights } from "@/components/security-insights"
import { CybersecurityNews } from "@/components/cybersecurity-news"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <main className="pt-16">
        <IPScanner />
        <FeatureSection />
        <StatsSection />
        <SecurityInsights />
        <CybersecurityNews />
      </main>
    </div>
  )
}

import { Navbar } from "@/components/navbar"
import { ThreatIntelligence } from "@/components/threat-intelligence"

export default function ThreatIntelPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16 p-6">
        <div className="max-w-7xl mx-auto">
          <ThreatIntelligence />
        </div>
      </main>
    </div>
  )
}

import { Navbar } from "@/components/navbar"
import { AdvancedScanner } from "@/components/advanced-scanner"

export default function AdvancedScanPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16 p-6">
        <div className="max-w-7xl mx-auto">
          <AdvancedScanner />
        </div>
      </main>
    </div>
  )
}

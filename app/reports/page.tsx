import { Navbar } from "@/components/navbar"
import { ReportingAnalytics } from "@/components/reporting-analytics"

export default function ReportsPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16 p-6">
        <div className="max-w-7xl mx-auto">
          <ReportingAnalytics />
        </div>
      </main>
    </div>
  )
}

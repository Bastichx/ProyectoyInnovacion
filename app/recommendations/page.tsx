import { Navbar } from "@/components/navbar"
import { RecommendationsPage } from "@/components/recommendations-page"

export default function Recommendations() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <RecommendationsPage />
      </main>
    </div>
  )
}

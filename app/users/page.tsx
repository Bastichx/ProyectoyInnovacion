import { Navbar } from "@/components/navbar"
import { UserManagement } from "@/components/user-management"

export default function UsersPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16 p-6">
        <div className="max-w-7xl mx-auto">
          <UserManagement />
        </div>
      </main>
    </div>
  )
}

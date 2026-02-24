import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { DashboardSection } from "@/components/dashboard-section"
import { EnergyChartsSection } from "@/components/energy-charts-section"
import { SolutionsSection } from "@/components/solutions-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <DashboardSection />
      <EnergyChartsSection />
      <SolutionsSection />
      <Footer />
    </main>
  )
}

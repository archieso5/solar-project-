"use client"

import {
  IndianRupee,
  ShieldCheck,
  TrendingUp,
  Home,
  Leaf,
  ArrowRight,
  BadgePercent,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const solutions = [
  {
    icon: IndianRupee,
    title: "Slash Your Bijli Bill",
    description:
      "Most homeowners save 50-90% on electricity from day one. Summer months can mean near-zero bills when your panels are at peak production.",
    tag: "Savings",
  },
  {
    icon: BadgePercent,
    title: "Up to 40% Govt. Subsidy",
    description:
      "Under PM-SURYA Ghar Muft Bijli Yojana, get up to 40% subsidy on rooftop solar for systems up to 3 kW -- saving lakhs upfront.",
    tag: "Incentive",
  },
  {
    icon: Home,
    title: "Boost Your Property Value",
    description:
      "Solar-equipped homes command a premium in the Indian real estate market. A typical system can add \u20B92-5 lakh to your property value.",
    tag: "Value",
  },
  {
    icon: ShieldCheck,
    title: "Protection from Tariff Hikes",
    description:
      "Lock in your energy costs for 25+ years. While DISCOM tariffs climb 5-8% annually, your solar electricity stays free after payback.",
    tag: "Security",
  },
  {
    icon: Leaf,
    title: "Reduce Your Carbon Footprint",
    description:
      "A typical residential solar system offsets 3-4 tonnes of CO2 annually -- equivalent to planting 100+ trees every single year.",
    tag: "Environment",
  },
  {
    icon: TrendingUp,
    title: "Earn with Net Metering",
    description:
      "Most Indian states offer net metering -- when your panels produce more than you use, the excess feeds back to the grid and you earn credits on your bill.",
    tag: "Income",
  },
]

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="relative py-20 lg:py-28"
      style={{
        background: "linear-gradient(180deg, #cccdcd 0%, #ffffff 100%)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section header */}
        <div className="mb-14 text-center">
          <span className="text-xs font-medium uppercase tracking-widest text-[#8b1a1a]">
            Why Solar Panels
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#0d0d0d] lg:text-4xl text-balance">
            6 Reasons to Go Solar Today
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#555555] leading-relaxed">
            Solar is not just clean energy -- it is a smart investment that pays
            for itself and keeps on giving for decades.
          </p>
        </div>

        {/* Solutions grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => (
            <Card
              key={solution.title}
              className="group border border-[#e0e0e0] bg-white/80 backdrop-blur-sm transition-all hover:border-[#8b1a1a]/20 hover:shadow-lg hover:shadow-[#8b1a1a]/5"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#8b1a1a]/5 transition-colors group-hover:bg-[#8b1a1a]/10">
                    <solution.icon className="h-5 w-5 text-[#8b1a1a]" />
                  </div>
                  <span className="rounded-full bg-[#f0f0f0] px-2.5 py-0.5 text-[10px] font-medium text-[#666666] uppercase tracking-wide">
                    {solution.tag}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#0d0d0d]">
                  {solution.title}
                </h3>
                <p className="mt-2 text-sm text-[#666666] leading-relaxed">
                  {solution.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <Button
            size="lg"
            className="bg-[#8b1a1a] text-white hover:bg-[#a82828] rounded-lg px-8"
          >
            Get Your Free Solar Estimate
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <p className="mt-3 text-xs text-[#888888]">
            No commitment required. See your savings in under 2 minutes.
          </p>
        </div>
      </div>
    </section>
  )
}

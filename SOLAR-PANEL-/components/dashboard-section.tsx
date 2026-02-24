"use client"

import { useState, useCallback } from "react"
import {
  Minus,
  Plus,
  Sun,
  Maximize2,
  Zap,
  IndianRupee,
  Clock,
  TrendingUp,
  Leaf,
  BatteryCharging,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const PANEL_WATT = 400
const SUN_HOURS = 5.0 // avg peak sun hours in India
const COST_PER_PANEL = 25000 // INR per panel (~400W)
const ELECTRICITY_RATE = 8 // INR per kWh (avg Indian residential tariff)
const ANNUAL_RATE_INCREASE = 0.05 // ~5% annual tariff hike in India
const SYSTEM_LIFESPAN = 25
// India PM-SURYA / State subsidy: 40% for up to 3kW, 20% for 3-10kW
function getSubsidy(totalCapacityKW: number, totalCost: number) {
  if (totalCapacityKW <= 3) {
    return totalCost * 0.4
  } else if (totalCapacityKW <= 10) {
    const subsidyOn3kW = (3 / totalCapacityKW) * totalCost * 0.4
    const subsidyOnRest =
      ((totalCapacityKW - 3) / totalCapacityKW) * totalCost * 0.2
    return subsidyOn3kW + subsidyOnRest
  } else {
    // Subsidy only on first 10kW
    const costFor10kW = (10 / totalCapacityKW) * totalCost
    const subsidyOn3kW = (3 / 10) * costFor10kW * 0.4
    const subsidyOnRest = (7 / 10) * costFor10kW * 0.2
    return subsidyOn3kW + subsidyOnRest
  }
}

function formatINR(value: number) {
  return value.toLocaleString("en-IN")
}

function useSolarCalc(panelCount: number) {
  const totalCapacity = (panelCount * PANEL_WATT) / 1000 // kW
  const dailyOutput = totalCapacity * SUN_HOURS // kWh/day
  const annualOutput = dailyOutput * 365
  const rooftopArea = panelCount * 18 // sq ft per panel
  const sunExposure = Math.min(95, 72 + panelCount * 0.8)
  const totalCost = panelCount * COST_PER_PANEL
  const subsidy = getSubsidy(totalCapacity, totalCost)
  const afterSubsidy = totalCost - subsidy
  const annualSavings = annualOutput * ELECTRICITY_RATE
  const paybackYears = afterSubsidy / annualSavings
  const co2Reduction = annualOutput * 0.00082 // metric tons per year (India grid factor)
  const treesEquivalent = Math.round(co2Reduction * 16.5)
  const gridIndependence = Math.min(92, panelCount * 3.5)

  // Lifetime savings accounting for rate increases
  let lifetimeSavings = 0
  for (let y = 0; y < SYSTEM_LIFESPAN; y++) {
    lifetimeSavings +=
      annualOutput * ELECTRICITY_RATE * Math.pow(1 + ANNUAL_RATE_INCREASE, y)
  }
  lifetimeSavings -= afterSubsidy

  // Home value increase (~INR 50,000 per kW in India)
  const homeValueIncrease = totalCapacity * 50000

  return {
    totalCapacity,
    dailyOutput,
    annualOutput,
    rooftopArea,
    sunExposure,
    totalCost,
    subsidy,
    afterSubsidy,
    annualSavings,
    paybackYears,
    co2Reduction,
    treesEquivalent,
    gridIndependence,
    lifetimeSavings,
    homeValueIncrease,
  }
}

export function DashboardSection() {
  const [panelCount, setPanelCount] = useState(12)
  const [animating, setAnimating] = useState(false)
  const calc = useSolarCalc(panelCount)

  const adjustPanels = useCallback((delta: number) => {
    setPanelCount((prev) => Math.max(1, Math.min(40, prev + delta)))
    setAnimating(true)
    setTimeout(() => setAnimating(false), 600)
  }, [])

  const pulse = animating ? "animate-pulse" : ""

  return (
    <section id="dashboard" className="relative bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="text-xs font-medium uppercase tracking-widest text-gridcrest-red-light">
            Solar Calculator
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Your Rooftop, Your Power Plant
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground leading-relaxed">
            Configure your solar array and watch the savings change in real
            time.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Map area */}
          <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card">
            <div className="relative h-[400px] lg:h-full min-h-[400px] bg-[#1a2332]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                  linear-gradient(rgba(139,26,26,0.08) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(139,26,26,0.08) 1px, transparent 1px)
                `,
                  backgroundSize: "30px 30px",
                }}
              />

              {/* Simulated rooftop */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-[240px] h-[180px] bg-[#2a3544] rounded-sm border border-[#3a4a5a] shadow-lg shadow-black/30">
                    <div className="p-3 grid grid-cols-4 gap-1.5">
                      {Array.from({ length: Math.min(panelCount, 16) }).map(
                        (_, i) => (
                          <div
                            key={i}
                            className={`aspect-[3/2] rounded-[2px] border border-[#2a5a9a]/40 transition-all duration-300 ${pulse}`}
                            style={{
                              background: `linear-gradient(135deg, #1a3a6a 0%, #0d2844 100%)`,
                              boxShadow: animating
                                ? "0 0 8px rgba(139,26,26,0.3)"
                                : "none",
                            }}
                          >
                            <div
                              className="h-full w-full opacity-20"
                              style={{
                                backgroundImage:
                                  "linear-gradient(0deg, transparent 49%, rgba(255,255,255,0.3) 50%, transparent 51%), linear-gradient(90deg, transparent 49%, rgba(255,255,255,0.3) 50%, transparent 51%)",
                                backgroundSize: "50% 50%",
                              }}
                            />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                  {panelCount > 16 && (
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground">
                      +{panelCount - 16} more panels on adjacent area
                    </div>
                  )}
                </div>
              </div>

              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-md bg-card/80 px-3 py-1.5 backdrop-blur-sm border border-border/40">
                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] font-medium text-muted-foreground">
                  Satellite View
                </span>
              </div>
              <div className="absolute bottom-4 right-4 text-[9px] text-muted-foreground/50">
                28.6139, 77.2090
              </div>
            </div>
          </div>

          {/* Panel Configuration Widget */}
          <div className="flex flex-col gap-4">
            {/* Panel Counter */}
            <Card className="border-border/60 bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Panel Configuration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center gap-6">
                  <button
                    onClick={() => adjustPanels(-1)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 bg-secondary/50 text-foreground transition-colors hover:bg-gridcrest-red/10 hover:border-gridcrest-red/30"
                    aria-label="Decrease panel count"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="text-center">
                    <div
                      className={`font-serif text-5xl font-bold text-foreground tabular-nums transition-transform ${animating ? "scale-110" : "scale-100"}`}
                    >
                      {panelCount}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Solar Panels
                    </div>
                  </div>
                  <button
                    onClick={() => adjustPanels(1)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 bg-secondary/50 text-foreground transition-colors hover:bg-gridcrest-red/10 hover:border-gridcrest-red/30"
                    aria-label="Increase panel count"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* System Specs */}
            <Card className="border-border/60 bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  System Specs
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <StatRow
                  icon={<Zap className="h-4 w-4" />}
                  label="System Capacity"
                  value={`${calc.totalCapacity.toFixed(1)} kW`}
                  animating={animating}
                />
                <StatRow
                  icon={<Sun className="h-4 w-4" />}
                  label="Daily Output"
                  value={`${calc.dailyOutput.toFixed(1)} kWh`}
                  animating={animating}
                />
                <StatRow
                  icon={<BatteryCharging className="h-4 w-4" />}
                  label="Annual Output"
                  value={`${Math.round(calc.annualOutput).toLocaleString("en-IN")} kWh`}
                  animating={animating}
                />
                <StatRow
                  icon={<Maximize2 className="h-4 w-4" />}
                  label="Rooftop Area Needed"
                  value={`${calc.rooftopArea.toLocaleString("en-IN")} sq ft`}
                  animating={animating}
                />
              </CardContent>
            </Card>

            {/* Environmental impact mini cards */}
            <div className="grid grid-cols-3 gap-3">
              <MiniCard
                label="CO2 Reduced"
                value={`${calc.co2Reduction.toFixed(1)}t`}
                sub="per year"
                animating={animating}
              />
              <MiniCard
                label="Trees Equiv."
                value={`${calc.treesEquivalent}`}
                sub="planted"
                animating={animating}
              />
              <MiniCard
                label="Energy Freedom"
                value={`${calc.gridIndependence.toFixed(0)}%`}
                sub="independence"
                animating={animating}
              />
            </div>
          </div>
        </div>

        {/* Financial Insights Grid */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {/* Total Cost Card */}
          <Card
            className={`border-border/60 bg-card/80 backdrop-blur-sm transition-all ${pulse}`}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gridcrest-red/10">
                  <IndianRupee className="h-4 w-4 text-gridcrest-red-light" />
                </div>
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  Estimated Investment
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="font-serif text-3xl font-bold text-foreground">
                {"\u20B9"}{formatINR(Math.round(calc.afterSubsidy))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                After govt. subsidy (PM-SURYA Ghar Yojana)
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-md bg-green-500/5 border border-green-500/10 px-2.5 py-1.5">
                <IndianRupee className="h-3 w-3 text-green-400" />
                <span className="text-[11px] text-green-400">
                  You save {"\u20B9"}{formatINR(Math.round(calc.subsidy))} with subsidy
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 w-full border-gridcrest-red/20 text-gridcrest-red-light hover:bg-gridcrest-red/5 hover:text-gridcrest-red-light"
              >
                Explore EMI Options
              </Button>
            </CardContent>
          </Card>

          {/* Payback Period Card */}
          <Card
            className={`border-border/60 bg-card/80 backdrop-blur-sm transition-all ${pulse}`}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gridcrest-red/10">
                  <Clock className="h-4 w-4 text-gridcrest-red-light" />
                </div>
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  Payback Period
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0">
                  <svg
                    viewBox="0 0 100 100"
                    className="h-full w-full -rotate-90"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="#2e2e2e"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="#8b1a1a"
                      strokeWidth="8"
                      strokeDasharray={`${(Math.min(calc.paybackYears, 25) / 25) * 264} 264`}
                      strokeLinecap="round"
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif text-lg font-bold text-foreground">
                      {calc.paybackYears.toFixed(1)}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    Year {Math.ceil(calc.paybackYears)} Break-even
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                    Then enjoy free bijli for{" "}
                    {SYSTEM_LIFESPAN - Math.ceil(calc.paybackYears)}+ more
                    years
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lifetime Savings Card */}
          <Card
            className={`border-border/60 bg-card/80 backdrop-blur-sm transition-all ${pulse}`}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gridcrest-red/10">
                  <TrendingUp className="h-4 w-4 text-gridcrest-red-light" />
                </div>
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  25-Year Net Savings
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="font-serif text-3xl font-bold text-foreground">
                {"\u20B9"}{formatINR(Math.round(calc.lifetimeSavings))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Projected savings over system lifetime
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Annual savings</span>
                  <span className="font-semibold text-foreground">
                    {"\u20B9"}{formatINR(Math.round(calc.annualSavings))}/yr
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Home value boost</span>
                  <span className="font-semibold text-green-400">
                    +{"\u20B9"}{formatINR(calc.homeValueIncrease)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

function StatRow({
  icon,
  label,
  value,
  animating,
}: {
  icon: React.ReactNode
  label: string
  value: string
  animating: boolean
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/80 text-muted-foreground">
          {icon}
        </div>
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span
        className={`font-mono text-sm font-semibold text-foreground tabular-nums transition-all ${animating ? "text-gridcrest-red-light scale-105" : "scale-100"}`}
      >
        {value}
      </span>
    </div>
  )
}

function MiniCard({
  label,
  value,
  sub,
  animating,
}: {
  label: string
  value: string
  sub: string
  animating: boolean
}) {
  return (
    <div
      className={`rounded-xl border border-border/60 bg-card/80 p-3 text-center backdrop-blur-sm transition-all ${animating ? "ring-1 ring-gridcrest-red/20" : ""}`}
    >
      <div className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div
        className={`mt-1 font-serif text-xl font-bold text-foreground transition-colors ${animating ? "text-gridcrest-red-light" : ""}`}
      >
        {value}
      </div>
      <div className="text-[10px] text-muted-foreground">{sub}</div>
    </div>
  )
}

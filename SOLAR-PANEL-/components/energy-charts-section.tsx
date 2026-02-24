"use client"

import { useState, useMemo } from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  Line,
  ComposedChart,
} from "recharts"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { TrendingUp, IndianRupee, Leaf, Lightbulb } from "lucide-react"

function formatINR(value: number) {
  return value.toLocaleString("en-IN")
}

// 25-year cumulative savings projection (Indian context)
const savingsProjectionData = Array.from({ length: 26 }, (_, i) => {
  const year = i
  const rate = 8 // INR per kWh
  const annualIncrease = 0.05 // 5% annual tariff hike in India
  const annualOutput = ((12 * 400) / 1000) * 5.0 * 365 // 12 panels, 5 sun hrs
  let cumSavings = 0
  for (let y = 0; y < year; y++) {
    cumSavings += annualOutput * rate * Math.pow(1 + annualIncrease, y)
  }
  const investment = 12 * 25000 * 0.7 // after ~30% avg subsidy
  return {
    year: `Yr ${year}`,
    savings: Math.round(cumSavings),
    investment: Math.round(investment),
  }
})

// Seasonal distribution factors (how much each month deviates from average)
// Summer months cost more (AC), winter moderate, spring/fall lower
const seasonalFactors = [
  { month: "Jan", factor: 1.03, solarOffset: 0.60 },
  { month: "Feb", factor: 0.95, solarOffset: 0.65 },
  { month: "Mar", factor: 0.86, solarOffset: 0.75 },
  { month: "Apr", factor: 0.78, solarOffset: 0.82 },
  { month: "May", factor: 0.92, solarOffset: 0.90 },
  { month: "Jun", factor: 1.17, solarOffset: 0.95 },
  { month: "Jul", factor: 1.36, solarOffset: 0.97 },
  { month: "Aug", factor: 1.33, solarOffset: 0.96 },
  { month: "Sep", factor: 1.08, solarOffset: 0.88 },
  { month: "Oct", factor: 0.89, solarOffset: 0.78 },
  { month: "Nov", factor: 0.95, solarOffset: 0.68 },
  { month: "Dec", factor: 1.06, solarOffset: 0.62 },
]

// Typical daily solar production curve
const dailyProductionData = [
  { hour: "5am", output: 0 },
  { hour: "6am", output: 0.2 },
  { hour: "7am", output: 0.8 },
  { hour: "8am", output: 1.8 },
  { hour: "9am", output: 2.9 },
  { hour: "10am", output: 3.8 },
  { hour: "11am", output: 4.3 },
  { hour: "12pm", output: 4.8 },
  { hour: "1pm", output: 4.6 },
  { hour: "2pm", output: 4.2 },
  { hour: "3pm", output: 3.5 },
  { hour: "4pm", output: 2.6 },
  { hour: "5pm", output: 1.4 },
  { hour: "6pm", output: 0.5 },
  { hour: "7pm", output: 0.1 },
  { hour: "8pm", output: 0 },
]

export function EnergyChartsSection() {
  const [monthlyBill, setMonthlyBill] = useState(2000)

  const monthlyBillData = useMemo(() => {
    return seasonalFactors.map(({ month, factor, solarOffset }) => {
      const withoutSolar = Math.round(monthlyBill * factor)
      const withSolar = Math.round(withoutSolar * (1 - solarOffset))
      return { month, withoutSolar, withSolar }
    })
  }, [monthlyBill])

  const annualSavings = useMemo(() => {
    return monthlyBillData.reduce(
      (sum, m) => sum + (m.withoutSolar - m.withSolar),
      0
    )
  }, [monthlyBillData])

  return (
    <section id="why-solar" className="relative bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="text-xs font-medium uppercase tracking-widest text-gridcrest-red-light">
            Why Go Solar
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
            The Numbers Speak for Themselves
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground leading-relaxed">
            Solar is not just good for the planet -- it is one of the smartest
            financial investments you can make for your home.
          </p>
        </div>

        {/* Main chart: 25-year savings projection */}
        <Card className="border-border/60 bg-card/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gridcrest-red/10">
                <TrendingUp className="h-4 w-4 text-gridcrest-red-light" />
              </div>
              <div>
                <CardTitle className="text-base font-semibold text-foreground">
                  25-Year Savings Projection
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  Cumulative savings vs. your one-time investment -- watch it
                  pay for itself
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                savings: {
                  label: "Cumulative Savings",
                  color: "#a82828",
                },
                investment: {
                  label: "Initial Investment",
                  color: "#555555",
                },
              }}
              className="h-[300px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={savingsProjectionData}
                  margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="gradSavings"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#a82828"
                        stopOpacity={0.35}
                      />
                      <stop
                        offset="100%"
                        stopColor="#a82828"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2e2e2e" />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: "#999999", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    interval={4}
                  />
                  <YAxis
                    tick={{ fill: "#999999", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `\u20B9${(v / 100000).toFixed(0)}L`}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend
                    wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
                    iconType="circle"
                    iconSize={8}
                  />
                  <Area
                    type="monotone"
                    dataKey="savings"
                    stroke="#a82828"
                    fill="url(#gradSavings)"
                    strokeWidth={2}
                    name={`Cumulative Savings (\u20B9)`}
                  />
                  <Line
                    type="monotone"
                    dataKey="investment"
                    stroke="#555555"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                    dot={false}
                    name={`Investment Cost (\u20B9)`}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Monthly Bill Comparison */}
          <Card className="border-border/60 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gridcrest-red/10">
                  <IndianRupee className="h-4 w-4 text-gridcrest-red-light" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">
                    Monthly Electricity Bill
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    Slide to set your current bill and see projected savings
                  </CardDescription>
                </div>
              </div>

              {/* Interactive Slider */}
              <div className="mt-4 rounded-lg border border-border/60 bg-muted/30 px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="bill-slider"
                    className="text-xs font-medium text-muted-foreground"
                  >
                    My current monthly bill is approximately
                  </label>
                  <span className="text-lg font-bold text-foreground tabular-nums">
                    {"\u20B9"}{formatINR(monthlyBill)}
                  </span>
                </div>
                <input
                  id="bill-slider"
                  type="range"
                  min={500}
                  max={10000}
                  step={100}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="bill-slider w-full h-2 rounded-full appearance-none cursor-pointer bg-secondary"
                  aria-label="Set your current monthly electricity bill"
                />
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[10px] text-muted-foreground">{"\u20B9"}500</span>
                  <span className="text-xs font-medium text-gridcrest-red-light">
                    Est. annual savings: {"\u20B9"}{formatINR(annualSavings)}
                  </span>
                  <span className="text-[10px] text-muted-foreground">{"\u20B9"}10,000</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  withoutSolar: {
                    label: "Without Solar",
                    color: "#555555",
                  },
                  withSolar: {
                    label: "With Solar",
                    color: "#a82828",
                  },
                }}
                className="h-[260px] w-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthlyBillData}
                    margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#2e2e2e" />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#999999", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#999999", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) => `\u20B9${formatINR(v)}`}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend
                      wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
                      iconType="circle"
                      iconSize={7}
                    />
                    <Bar
                      dataKey="withoutSolar"
                      fill="#555555"
                      name={`Without Solar (\u20B9)`}
                      radius={[3, 3, 0, 0]}
                    />
                    <Bar
                      dataKey="withSolar"
                      fill="#a82828"
                      name={`With Solar (\u20B9)`}
                      radius={[3, 3, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Daily Solar Production Curve */}
          <Card className="border-border/60 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gridcrest-red/10">
                  <Leaf className="h-4 w-4 text-gridcrest-red-light" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">
                    Typical Daily Solar Output
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    How your panels generate power throughout a sunny day
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  output: {
                    label: "Solar Output",
                    color: "#a82828",
                  },
                }}
                className="h-[260px] w-full"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={dailyProductionData}
                    margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="gradOutput"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#a82828"
                          stopOpacity={0.4}
                        />
                        <stop
                          offset="100%"
                          stopColor="#a82828"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2e2e2e" />
                    <XAxis
                      dataKey="hour"
                      tick={{ fill: "#999999", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#999999", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      unit=" kW"
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="output"
                      stroke="#a82828"
                      fill="url(#gradOutput)"
                      strokeWidth={2}
                      name="Solar Output (kW)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Consumer CTA Banner */}
        <div className="mt-8 rounded-xl border border-gridcrest-red/10 bg-gridcrest-red/[0.03] p-6">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gridcrest-red/10">
              <Lightbulb className="h-5 w-5 text-gridcrest-red-light" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-foreground">
                Did You Know?
              </h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                Electricity tariffs in India have risen an average of{" "}
                <span className="font-semibold text-gridcrest-red-light">
                  5% per year
                </span>{" "}
                over the past decade. Under PM-SURYA Ghar Muft Bijli Yojana,
                you can get up to 40% subsidy on installation. Lock in your
                energy costs now -- the longer you wait, the more you pay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

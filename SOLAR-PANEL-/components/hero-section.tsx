"use client"

import { useState } from "react"
import { MapPin, Search, LocateFixed } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const [address, setAddress] = useState("")
  const [locating, setLocating] = useState(false)

  function handleLocate() {
    setLocating(true)
    setTimeout(() => {
      setAddress("Sector 62, Noida, Uttar Pradesh")
      setLocating(false)
    }, 1200)
  }

  return (
    <section className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradient matching logo: dark with subtle red glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a0808_0%,_#0d0d0d_50%,_#000000_100%)]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gridcrest-red/5 blur-[120px]" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(139,26,26,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139,26,26,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gridcrest-red/20 bg-gridcrest-red/5 px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-gridcrest-red animate-pulse" />
          <span className="text-xs font-medium tracking-wide text-gridcrest-red-light uppercase">
            Solar ROI Calculator
          </span>
        </div>

        <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-7xl text-balance">
          Power Your Home.
          <br />
          <span className="bg-gradient-to-r from-gridcrest-red-light to-gridcrest-red bg-clip-text text-transparent">
            Cut Your Bills.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
          See exactly how much you can save with solar panels. Get instant
          estimates on cost, payback period, and lifetime savings tailored to
          your rooftop.
        </p>

        {/* Address Search Bar */}
        <div className="mx-auto mt-10 max-w-xl">
          <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-card/80 p-1.5 backdrop-blur-sm shadow-lg shadow-black/20">
            <div className="flex flex-1 items-center gap-2 px-3">
              <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                type="text"
                placeholder="Enter your city or pincode to get started..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="flex-1 bg-transparent py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                onClick={handleLocate}
                className="shrink-0 text-muted-foreground transition-colors hover:text-gridcrest-red-light"
                aria-label="Use my location"
              >
                <LocateFixed
                  className={`h-4 w-4 ${locating ? "animate-spin" : ""}`}
                />
              </button>
            </div>
            <Button className="bg-gridcrest-red text-primary-foreground hover:bg-gridcrest-red-light rounded-lg px-5">
              <Search className="mr-2 h-4 w-4" />
              Estimate
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            We assess your rooftop solar potential based on your location and sun hours
          </p>
        </div>

        {/* Quick stats - consumer-exciting */}
        <div className="mx-auto mt-14 grid max-w-lg grid-cols-3 gap-8">
          {[
            { value: "40%", label: "Govt. Subsidy (up to 3 kW)" },
            { value: "\u20B910L+", label: "Avg. Lifetime Savings" },
            { value: "4-6 Yr", label: "Avg. Payback Period" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-2xl font-bold text-foreground lg:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator - inside flow, not absolute */}
        <div className="mt-14 flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
            Scroll to explore
          </span>
          <div className="h-8 w-5 rounded-full border border-muted-foreground/30 p-1">
            <div className="h-1.5 w-1.5 rounded-full bg-gridcrest-red animate-bounce mx-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Solar Calculator", href: "#dashboard" },
  { label: "Why Solar", href: "#why-solar" },
  { label: "Solutions", href: "#solutions" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/images/gridcrest-logo.png"
            alt="GridCrest logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <span className="font-serif text-xl font-bold tracking-tight text-foreground">
            GridCrest
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="outline"
            size="sm"
            className="border-border/60 text-muted-foreground hover:text-foreground"
          >
            Log In
          </Button>
          <Button
            size="sm"
            className="bg-gridcrest-red text-primary-foreground hover:bg-gridcrest-red-light"
          >
            Get Free Quote
          </Button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/40 bg-background/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 px-3">
              <Button
                variant="outline"
                size="sm"
                className="border-border/60 text-muted-foreground hover:text-foreground w-full"
              >
                Log In
              </Button>
              <Button
                size="sm"
                className="bg-gridcrest-red text-primary-foreground hover:bg-gridcrest-red-light w-full"
              >
                Get Free Quote
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

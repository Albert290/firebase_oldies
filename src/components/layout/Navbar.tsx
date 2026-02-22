
"use client"

import Link from "next/link"
import { Dumbbell, Menu, X, User, ShieldCheck } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
          <Dumbbell className="h-8 w-8 text-accent" />
          <span>Gym<span className="text-foreground">Sync</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
          <Link href="/#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
          <Link href="/dashboard" className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
            <User className="h-4 w-4" />
            Dashboard
          </Link>
          <Link href="/admin" className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
            <ShieldCheck className="h-4 w-4" />
            Admin
          </Link>
          <Button asChild variant="default" className="bg-primary hover:bg-primary/90">
            <Link href="/#register">Join Now</Link>
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b p-4 flex flex-col gap-4 animate-in slide-in-from-top-4">
          <Link href="/#features" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Features</Link>
          <Link href="/#pricing" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
          <Link href="/dashboard" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Member Dashboard</Link>
          <Link href="/admin" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Admin Panel</Link>
          <Button asChild className="w-full">
            <Link href="/#register" onClick={() => setIsMenuOpen(false)}>Register Today</Link>
          </Button>
        </div>
      )}
    </nav>
  )
}


"use client"

import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, Zap, Shield, Smartphone, ArrowRight, Dumbbell } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export default function LandingPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Registration Successful",
        description: "Welcome to GymSync! Redirecting to dashboard...",
      })
      window.location.href = "/dashboard"
    }, 1500)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-primary text-white">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 space-y-6">
            <h1 className="text-5xl lg:text-7xl font-headline font-extrabold tracking-tight leading-tight">
              Unleash Your <span className="text-accent">Strength</span> With GymSync
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-lg">
              The smartest way to manage your fitness journey. Seamless payments, easy registrations, and professional tracking.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-semibold">
                Start Your Trial <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 font-semibold">
                Explore Plans
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image 
              src="https://picsum.photos/seed/gym1/800/600" 
              alt="Gym Interior" 
              fill 
              className="object-cover"
              data-ai-hint="gym interior"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-headline font-bold mb-4">Why Choose GymSync?</h2>
            <p className="text-muted-foreground">Everything you need to stay focused on your training while we handle the administration.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Smartphone, title: "M-Pesa Payments", desc: "Pay securely and instantly via M-Pesa. Manual admin confirmation ensures accuracy." },
              { icon: Zap, title: "Instant Access", desc: "Get immediate access to your dashboard and subscription status upon approval." },
              { icon: Shield, title: "Professional Tracking", desc: "Track your attendance, renewal dates, and payment history in one place." },
            ].map((feature, i) => (
              <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-headline font-bold">Join the Elite Fitness Community</h2>
            <div className="space-y-4">
              {[
                "Modern high-end equipment",
                "Certified personal trainers",
                "Clean and spacious facilities",
                "Custom workout plans",
                "24/7 priority support",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Card className="shadow-2xl border-none">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl">Create your account</CardTitle>
              <CardDescription>Enter your details below to get started</CardDescription>
            </CardHeader>
            <form onSubmit={handleRegister}>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" placeholder="Doe" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number (M-Pesa)</Label>
                  <Input id="phone" type="tel" placeholder="0712 345 678" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plan">Subscription Plan</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic Monthly (KSH 3,500)</SelectItem>
                      <SelectItem value="pro">Pro Quarterly (KSH 9,000)</SelectItem>
                      <SelectItem value="elite">Elite Yearly (KSH 30,000)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
                  {loading ? "Registering..." : "Create Account"}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 border-t bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-headline font-bold text-xl text-primary">
            <Dumbbell className="h-6 w-6 text-accent" />
            <span>GymSync</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary">Terms</Link>
            <Link href="#" className="hover:text-primary">Privacy</Link>
            <Link href="#" className="hover:text-primary">Help</Link>
            <Link href="#" className="hover:text-primary">Contact</Link>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} GymSync Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

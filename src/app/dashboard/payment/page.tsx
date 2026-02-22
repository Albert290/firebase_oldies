
"use client"

import Navbar from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Smartphone, CheckCircle, Info, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function PaymentPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Payment Submitted",
        description: "Your M-Pesa transaction is being reviewed by an admin.",
      })
      setStep(3)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <Link href="/dashboard" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>

        {step === 1 && (
          <Card className="border-none shadow-xl">
            <CardHeader>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Smartphone className="h-6 w-6" />
              </div>
              <CardTitle className="text-3xl">Renew Subscription</CardTitle>
              <CardDescription>Follow the instructions below to pay via M-Pesa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-secondary/50 p-6 rounded-xl space-y-4">
                <h3 className="font-bold text-lg">M-Pesa Paybill Instructions</h3>
                <ol className="list-decimal list-inside space-y-3 text-sm">
                  <li>Go to M-PESA menu on your phone</li>
                  <li>Select <strong>Lipa Na M-PESA</strong></li>
                  <li>Select <strong>Pay Bill</strong></li>
                  <li>Enter Business Number: <strong>522522</strong> (KCB)</li>
                  <li>Enter Account Number: <strong>1234567</strong> (GymSync)</li>
                  <li>Enter Amount: <strong>KSH 9,000</strong></li>
                  <li>Enter your M-PESA PIN and send</li>
                </ol>
              </div>
              
              <div className="flex gap-3 p-4 bg-blue-50 border border-blue-100 rounded-lg text-blue-800 text-sm">
                <Info className="h-5 w-5 shrink-0" />
                <p>After paying, you'll receive a confirmation SMS from M-Pesa. Please keep the Transaction ID (e.g., QW12ER34) ready for the next step.</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => setStep(2)} className="w-full bg-primary hover:bg-primary/90 py-6 text-lg font-bold">
                I Have Paid, Proceed
              </Button>
            </CardFooter>
          </Card>
        )}

        {step === 2 && (
          <Card className="border-none shadow-xl animate-in fade-in zoom-in-95 duration-300">
            <CardHeader>
              <CardTitle className="text-2xl">Confirm Payment</CardTitle>
              <CardDescription>Enter the M-Pesa transaction details for manual verification.</CardDescription>
            </CardHeader>
            <form onSubmit={handlePaymentSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tx-id">M-Pesa Transaction ID</Label>
                  <Input id="tx-id" placeholder="e.g. QX89LK23" className="uppercase font-mono" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number Used</Label>
                  <Input id="phone" type="tel" placeholder="0712345678" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Confirmed Amount (KSH)</Label>
                  <Input id="amount" type="number" defaultValue="9000" readOnly className="bg-secondary/30" />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3">
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={loading}>
                  {loading ? "Verifying..." : "Submit for Approval"}
                </Button>
                <Button variant="ghost" className="w-full" onClick={() => setStep(1)} disabled={loading}>
                  Go Back
                </Button>
              </CardFooter>
            </form>
          </Card>
        )}

        {step === 3 && (
          <Card className="border-none shadow-xl text-center p-12 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex flex-col items-center gap-6">
              <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <CheckCircle className="h-12 w-12" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-headline font-bold">Thank You!</h2>
                <p className="text-muted-foreground text-lg">Your payment request has been received. Our team will verify it and update your status within 2 hours.</p>
              </div>
              <Button asChild className="mt-4">
                <Link href="/dashboard">Return to Dashboard</Link>
              </Button>
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}

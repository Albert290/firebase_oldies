
"use client"

import Navbar from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  CreditCard, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Activity, 
  Download,
  AlertCircle
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  // Mock data for the dashboard
  const user = {
    name: "John Doe",
    plan: "Pro Quarterly",
    status: "Active",
    expiryDate: "Oct 24, 2024",
    daysLeft: 45,
    progress: 65,
    payments: [
      { date: "2024-07-24", amount: "9,000", method: "M-Pesa", status: "Approved" },
      { date: "2024-04-24", amount: "9,000", method: "M-Pesa", status: "Approved" },
    ]
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold">Welcome back, {user.name}</h1>
            <p className="text-muted-foreground">Manage your gym subscription and track progress.</p>
          </div>
          <Button asChild className="bg-accent hover:bg-accent/90">
            <Link href="/dashboard/payment">Renew Subscription</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Status Card */}
          <Card className="border-none shadow-md overflow-hidden">
            <div className="h-1.5 bg-primary w-full" />
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Subscription Status</CardTitle>
              <Badge variant={user.status === "Active" ? "default" : "destructive"} className={user.status === "Active" ? "bg-green-500 hover:bg-green-600" : ""}>
                {user.status}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.plan}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                Valid until {user.expiryDate}
              </p>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Usage Cycle</span>
                  <span>{user.daysLeft} days left</span>
                </div>
                <Progress value={user.progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border-none shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12 Visits</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                +3 from last month
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="text-center">
                  <div className="text-lg font-semibold">4.5h</div>
                  <div className="text-[10px] text-muted-foreground uppercase">Avg Time</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold">Mon/Wed</div>
                  <div className="text-[10px] text-muted-foreground uppercase">Peak Days</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Payment */}
          <Card className="border-none shadow-md bg-primary text-primary-foreground">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Next Renewal</CardTitle>
              <Clock className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">KSH 9,000</div>
              <p className="text-xs opacity-80 mt-1">Due on {user.expiryDate}</p>
              <Button size="sm" variant="secondary" className="w-full mt-4 bg-white text-primary hover:bg-white/90" asChild>
                <Link href="/dashboard/payment">Pay via M-Pesa</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payment History */}
          <Card className="lg:col-span-2 border-none shadow-md">
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Your recent transactions and subscription renewals.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-secondary/30">
                    <tr>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Amount</th>
                      <th className="px-4 py-3 font-medium">Method</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {user.payments.map((p, i) => (
                      <tr key={i} className="hover:bg-secondary/10 transition-colors">
                        <td className="px-4 py-4">{p.date}</td>
                        <td className="px-4 py-4 font-semibold">KSH {p.amount}</td>
                        <td className="px-4 py-4">{p.method}</td>
                        <td className="px-4 py-4">
                          <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                            {p.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Download className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Announcements/Alerts */}
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Announcements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3 p-3 rounded-lg bg-orange-50 border border-orange-100 text-orange-800">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <div className="text-sm">
                  <p className="font-semibold">Holiday Hours</p>
                  <p className="opacity-80">The gym will be closed on Oct 20th for Mashujaa Day.</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100 text-blue-800">
                <Activity className="h-5 w-5 shrink-0" />
                <div className="text-sm">
                  <p className="font-semibold">New Yoga Class</p>
                  <p className="opacity-80">Starting next Monday at 6:00 AM. Free for Pro members.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

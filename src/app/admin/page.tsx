
"use client"

import Navbar from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Users, 
  CreditCard, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Mail, 
  MessageSquare,
  MoreVertical,
  Activity
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminDashboard() {
  const { toast } = useToast()
  
  // Mock members data
  const [members, setMembers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", phone: "0711223344", plan: "Pro Quarterly", status: "Active", joined: "2024-01-15" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "0722334455", plan: "Basic Monthly", status: "Expiring", joined: "2024-06-20" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", phone: "0733445566", plan: "Elite Yearly", status: "Active", joined: "2023-11-05" },
    { id: 4, name: "Sarah Williams", email: "sarah@example.com", phone: "0744556677", plan: "Basic Monthly", status: "Expired", joined: "2024-05-12" },
  ])

  // Mock pending payments
  const [pendingPayments, setPendingPayments] = useState([
    { id: "P101", user: "Sarah Williams", amount: "3,500", txId: "QX89LK23", phone: "0744556677", date: "2024-09-10" },
    { id: "P102", user: "David Kimani", amount: "9,000", txId: "ZA45YU78", phone: "0799887766", date: "2024-09-11" },
  ])

  const approvePayment = (id: string) => {
    setPendingPayments(prev => prev.filter(p => p.id !== id))
    toast({
      title: "Payment Approved",
      description: "Member subscription has been updated and SMS notification sent.",
    })
  }

  const sendNotification = (type: 'SMS' | 'Email', memberName: string) => {
    toast({
      title: `${type} Sent`,
      description: `A renewal reminder has been sent to ${memberName}.`,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-headline font-bold">Admin Console</h1>
            <p className="text-muted-foreground">Manage members, subscriptions, and verify M-Pesa payments.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" /> Export Report
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" /> Add New Member
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Members", value: "248", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
            { label: "Active Subs", value: "212", icon: Activity, color: "text-green-600", bg: "bg-green-100" },
            { label: "Pending Payments", value: pendingPayments.length.toString(), icon: CreditCard, color: "text-orange-600", bg: "bg-orange-100" },
            { label: "Revenue (Sept)", value: "KSH 425k", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100" },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  </div>
                  <div className={`h-12 w-12 rounded-full ${stat.bg} flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="payments" className="space-y-6">
          <TabsList className="bg-secondary/50 p-1">
            <TabsTrigger value="payments" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <CreditCard className="mr-2 h-4 w-4" /> Pending Approvals
            </TabsTrigger>
            <TabsTrigger value="members" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <Users className="mr-2 h-4 w-4" /> Member Directory
            </TabsTrigger>
          </TabsList>

          <TabsContent value="payments">
            <Card className="border-none shadow-md overflow-hidden">
              <CardHeader>
                <CardTitle>Verify M-Pesa Transactions</CardTitle>
                <CardDescription>Manually confirm these payments against your M-Pesa business portal.</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingPayments.length > 0 ? (
                  <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-muted-foreground uppercase bg-secondary/30">
                        <tr>
                          <th className="px-4 py-3">Member</th>
                          <th className="px-4 py-3">Transaction ID</th>
                          <th className="px-4 py-3">Amount</th>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {pendingPayments.map((p) => (
                          <tr key={p.id} className="hover:bg-secondary/10">
                            <td className="px-4 py-4">
                              <div className="font-medium">{p.user}</div>
                              <div className="text-xs text-muted-foreground">{p.phone}</div>
                            </td>
                            <td className="px-4 py-4 font-mono font-semibold text-primary">{p.txId}</td>
                            <td className="px-4 py-4 font-semibold">KSH {p.amount}</td>
                            <td className="px-4 py-4">{p.date}</td>
                            <td className="px-4 py-4 text-right flex justify-end gap-2">
                              <Button 
                                size="sm" 
                                className="bg-green-600 hover:bg-green-700 h-8"
                                onClick={() => approvePayment(p.id)}
                              >
                                <CheckCircle className="mr-1 h-3.5 w-3.5" /> Approve
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="text-destructive border-destructive/20 hover:bg-destructive/10 h-8"
                              >
                                <XCircle className="mr-1 h-3.5 w-3.5" /> Reject
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-3">
                    <div className="h-16 w-16 bg-secondary/50 rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-medium">All caught up!</h3>
                    <p className="text-muted-foreground">No pending payments requiring approval.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="members">
            <Card className="border-none shadow-md overflow-hidden">
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle>Member Directory</CardTitle>
                  <CardDescription>View and manage your gym community members.</CardDescription>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search members..." className="pl-9" />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-secondary/30">
                      <tr>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Subscription</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Joined</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {members.map((m) => (
                        <tr key={m.id} className="hover:bg-secondary/10">
                          <td className="px-4 py-4">
                            <div className="font-semibold">{m.name}</div>
                            <div className="text-xs text-muted-foreground">{m.email}</div>
                          </td>
                          <td className="px-4 py-4">{m.plan}</td>
                          <td className="px-4 py-4">
                            <Badge variant={
                              m.status === "Active" ? "default" : 
                              m.status === "Expiring" ? "secondary" : "destructive"
                            }>
                              {m.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 text-muted-foreground">{m.joined}</td>
                          <td className="px-4 py-4 text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Member Actions</DropdownMenuLabel>
                                <DropdownMenuItem>Edit Details</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => sendNotification('SMS', m.name)}>
                                  <MessageSquare className="mr-2 h-4 w-4" /> Send SMS Reminder
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => sendNotification('Email', m.name)}>
                                  <Mail className="mr-2 h-4 w-4" /> Send Email Reminder
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-destructive">Deactivate Member</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

function Download(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  )
}

function Plus(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}

function TrendingUp(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}

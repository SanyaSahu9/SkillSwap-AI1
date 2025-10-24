"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, LogOut, MessageSquare, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock swap data
const mockSwaps = [
  {
    id: 1,
    partnerName: "Sarah Chen",
    partnerSkill: "UI Design",
    yourSkill: "React Development",
    status: "active",
    startDate: "2025-01-15",
    messages: 5,
    lastMessage: "Looking forward to working with you!",
  },
  {
    id: 2,
    partnerName: "Alex Rodriguez",
    partnerSkill: "Node.js Backend",
    yourSkill: "Frontend Development",
    status: "pending",
    startDate: "2025-01-20",
    messages: 2,
    lastMessage: "Sounds great! When can we start?",
  },
  {
    id: 3,
    partnerName: "Emma Thompson",
    partnerSkill: "Content Writing",
    yourSkill: "Graphic Design",
    status: "completed",
    startDate: "2024-12-01",
    endDate: "2024-12-15",
    messages: 12,
    lastMessage: "Thanks for the amazing work!",
  },
]

export default function SwapsPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"active" | "pending" | "completed">("active")
  const [selectedSwap, setSelectedSwap] = useState<(typeof mockSwaps)[0] | null>(null)
  const user = JSON.parse(typeof window !== "undefined" ? localStorage.getItem("user") || "{}" : "{}")

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const filteredSwaps = mockSwaps.filter((swap) => swap.status === activeTab)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Clock className="w-4 h-4 text-blue-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-blue-500/10 text-blue-700 border-blue-500/30"
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/30"
      case "completed":
        return "bg-green-500/10 text-green-700 border-green-500/30"
      default:
        return ""
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SkillSwap AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
              {getInitials(user.name || "User")}
            </div>
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">My Swaps</h1>
          <p className="text-lg text-muted-foreground">Manage your active swaps and communicate with partners</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-border/40">
          {[
            { id: "active", label: "Active", count: mockSwaps.filter((s) => s.status === "active").length },
            { id: "pending", label: "Pending", count: mockSwaps.filter((s) => s.status === "pending").length },
            { id: "completed", label: "Completed", count: mockSwaps.filter((s) => s.status === "completed").length },
          ].map(({ id, label, count }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === id
                  ? "border-blue-500 text-blue-500"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
              <span className="ml-2 px-2 py-0.5 rounded-full bg-muted text-xs font-medium text-muted-foreground">
                {count}
              </span>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Swaps List */}
          <div className="lg:col-span-2 space-y-4">
            {filteredSwaps.length > 0 ? (
              filteredSwaps.map((swap) => (
                <Card
                  key={swap.id}
                  className={`border-border/50 cursor-pointer transition-all hover:shadow-lg ${
                    selectedSwap?.id === swap.id ? "ring-2 ring-blue-500" : ""
                  }`}
                  onClick={() => setSelectedSwap(swap)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                          {getInitials(swap.partnerName)}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{swap.partnerName}</h3>
                          <p className="text-sm text-muted-foreground">
                            You offer: <span className="text-foreground font-medium">{swap.yourSkill}</span>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            They offer: <span className="text-foreground font-medium">{swap.partnerSkill}</span>
                          </p>
                        </div>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full border flex items-center gap-2 ${getStatusColor(swap.status)}`}
                      >
                        {getStatusIcon(swap.status)}
                        <span className="text-xs font-medium capitalize">{swap.status}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Started {swap.startDate}</span>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MessageSquare className="w-4 h-4" />
                        <span>{swap.messages} messages</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="border-border/50 text-center py-12">
                <CardContent>
                  <p className="text-muted-foreground mb-4">No {activeTab} swaps yet</p>
                  <Link href="/matches">
                    <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                      Find Matches
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Swap Details & Chat */}
          {selectedSwap ? (
            <Card className="border-border/50 h-fit sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Swap Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">Partner</h4>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                      {getInitials(selectedSwap.partnerName)}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{selectedSwap.partnerName}</p>
                      <p className="text-xs text-muted-foreground">Active swap partner</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-1">YOU OFFER</p>
                    <p className="text-sm font-medium text-foreground">{selectedSwap.yourSkill}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-1">THEY OFFER</p>
                    <p className="text-sm font-medium text-foreground">{selectedSwap.partnerSkill}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground">LATEST MESSAGE</p>
                  <p className="text-sm text-foreground italic">"{selectedSwap.lastMessage}"</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-border/50">
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Open Chat
                  </Button>
                  {selectedSwap.status === "pending" && (
                    <>
                      <Button variant="outline" className="w-full border-border/50 bg-transparent">
                        Accept Swap
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full border-destructive/50 text-destructive hover:bg-destructive/10 bg-transparent"
                      >
                        Decline
                      </Button>
                    </>
                  )}
                  {selectedSwap.status === "completed" && (
                    <Button variant="outline" className="w-full border-border/50 bg-transparent">
                      Leave Review
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border/50 h-fit sticky top-24">
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">Select a swap to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, LogOut, Settings, Coins, Gift, Users, MessageSquare, Star } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SkillSwap AI</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border/50">
              <Coins className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-foreground">{user.skillCoins || 0} SkillCoins</span>
            </div>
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
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-border/40 overflow-x-auto">
          {[
            { id: "overview", label: "Overview", icon: Users },
            { id: "profile", label: "My Profile", icon: Settings },
            { id: "matches", label: "Find Matches", icon: Users },
            { id: "jobs", label: "Post a Job", icon: Gift },
            { id: "swaps", label: "My Swaps", icon: MessageSquare },
            { id: "plans", label: "Plans & Upgrades", icon: Star },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === id
                  ? "border-blue-500 text-blue-500"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Free Swaps Remaining</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{user.freeSwaps || 3}</div>
                  <p className="text-xs text-muted-foreground mt-1">Resets monthly</p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">SkillCoins Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{user.skillCoins || 0}</div>
                  <p className="text-xs text-muted-foreground mt-1">For premium swaps</p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Jobs Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{user.jobsDone || 0}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Rating: {user.rating ? `${user.rating.toFixed(1)}★` : "No rating yet"}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Welcome to SkillSwap AI!</CardTitle>
                <CardDescription>You're all set up and ready to start swapping skills</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground">
                  You have <strong>{user.freeSwaps || 3} free swaps</strong> available this month. Use them to exchange
                  skills with other users without spending SkillCoins.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <Link href="/dashboard?tab=matches">
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                      Find Matches
                    </Button>
                  </Link>
                  <Link href="/dashboard?tab=jobs">
                    <Button variant="outline" className="w-full border-border/50 bg-transparent">
                      Post a Job
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>My Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-semibold">
                  {getInitials(user.name || "User")}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground">{user.name}</h3>
                  <p className="text-muted-foreground">{user.tagline || "No tagline yet"}</p>
                  <p className="text-sm text-muted-foreground mt-2">{user.bio || "No bio yet"}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Skills I Can Offer</h4>
                  <div className="flex flex-wrap gap-2">
                    {user.skills && user.skills.length > 0 ? (
                      user.skills.map((skill: string, index: number) => (
                        <span
                          key={index}
                          className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30 text-sm text-foreground"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-sm">No skills added yet</p>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3">Skills I Want to Learn</h4>
                  <div className="flex flex-wrap gap-2">
                    {user.wantToLearn && user.wantToLearn.length > 0 ? (
                      user.wantToLearn.map((skill: string, index: number) => (
                        <span
                          key={index}
                          className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30 text-sm text-foreground"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-sm">No skills added yet</p>
                    )}
                  </div>
                </div>
              </div>

              <Button variant="outline" className="border-border/50 bg-transparent">
                Edit Profile
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Placeholder for other tabs */}
        {["matches", "jobs", "swaps", "plans"].includes(activeTab) && (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="capitalize">{activeTab.replace("-", " ")}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Coming soon...</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}

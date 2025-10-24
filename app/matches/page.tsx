"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Zap, LogOut, Search, Star, MapPin, MessageSquare } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock data for AI-matched profiles
const mockMatches = [
  {
    id: 1,
    name: "Sarah Chen",
    tagline: "UI/UX Designer & Illustrator",
    skills: ["UI Design", "Figma", "Illustration"],
    wantToLearn: ["React", "Web Development"],
    rating: 4.8,
    jobsDone: 12,
    location: "San Francisco, CA",
    matchScore: 95,
  },
  {
    id: 2,
    name: "Alex Rodriguez",
    tagline: "Full-stack Developer",
    skills: ["React", "Node.js", "Python"],
    wantToLearn: ["UI Design", "Marketing"],
    rating: 4.9,
    jobsDone: 18,
    location: "New York, NY",
    matchScore: 92,
  },
  {
    id: 3,
    name: "Emma Thompson",
    tagline: "Content Creator & Marketer",
    skills: ["Content Writing", "Social Media", "Video Editing"],
    wantToLearn: ["Graphic Design", "SEO"],
    rating: 4.7,
    jobsDone: 9,
    location: "Los Angeles, CA",
    matchScore: 88,
  },
  {
    id: 4,
    name: "James Park",
    tagline: "Graphic Designer & Branding Expert",
    skills: ["Graphic Design", "Branding", "Adobe Suite"],
    wantToLearn: ["Frontend Development", "Animation"],
    rating: 4.6,
    jobsDone: 15,
    location: "Seattle, WA",
    matchScore: 85,
  },
]

export default function MatchesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterSkill, setFilterSkill] = useState("")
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

  const filteredMatches = mockMatches.filter((match) => {
    const matchesSearch =
      match.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      match.tagline.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter =
      !filterSkill ||
      match.skills.some((s) => s.toLowerCase().includes(filterSkill.toLowerCase())) ||
      match.wantToLearn.some((s) => s.toLowerCase().includes(filterSkill.toLowerCase()))
    return matchesSearch && matchesFilter
  })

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
          <h1 className="text-4xl font-bold text-foreground mb-2">Find Your Perfect Match</h1>
          <p className="text-lg text-muted-foreground">
            AI-powered suggestions based on your skills and learning goals
          </p>
        </div>

        {/* Search and Filter */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or tagline..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input border-border/50"
            />
          </div>
          <Input
            placeholder="Filter by skill..."
            value={filterSkill}
            onChange={(e) => setFilterSkill(e.target.value)}
            className="bg-input border-border/50"
          />
        </div>

        {/* Matches Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredMatches.map((match) => (
            <Card key={match.id} className="border-border/50 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-semibold flex-shrink-0">
                      {getInitials(match.name)}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{match.name}</CardTitle>
                      <CardDescription className="text-sm">{match.tagline}</CardDescription>
                      <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        {match.location}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30">
                      <span className="text-sm font-semibold text-blue-600">{match.matchScore}% Match</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium text-foreground">{match.rating}</span>
                  </div>
                  <div className="text-muted-foreground">{match.jobsDone} jobs completed</div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Can Offer</h4>
                  <div className="flex flex-wrap gap-2">
                    {match.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 rounded-md bg-blue-500/10 border border-blue-500/30 text-xs text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Wants to Learn</h4>
                  <div className="flex flex-wrap gap-2">
                    {match.wantToLearn.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 rounded-md bg-purple-500/10 border border-purple-500/30 text-xs text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                    size="sm"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  <Button variant="outline" className="flex-1 border-border/50 bg-transparent" size="sm">
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredMatches.length === 0 && (
          <Card className="border-border/50 text-center py-12">
            <CardContent>
              <p className="text-muted-foreground mb-4">No matches found. Try adjusting your search filters.</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setFilterSkill("")
                }}
                variant="outline"
                className="border-border/50 bg-transparent"
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}

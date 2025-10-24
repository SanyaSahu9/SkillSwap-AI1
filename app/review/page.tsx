"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, LogOut, Star } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function ReviewPage() {
  const router = useRouter()
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [review, setReview] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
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

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate review submission
      const reviewData = {
        id: Date.now(),
        rating,
        review,
        partnerName: "Sarah Chen",
        createdAt: new Date().toISOString(),
      }

      // Store review in localStorage
      const reviews = JSON.parse(localStorage.getItem("reviews") || "[]")
      reviews.push(reviewData)
      localStorage.setItem("reviews", JSON.stringify(reviews))

      // Update user rating
      const updatedUser = {
        ...user,
        rating: ((user.rating || 0) + rating) / 2,
        jobsDone: (user.jobsDone || 0) + 1,
      }
      localStorage.setItem("user", JSON.stringify(updatedUser))

      router.push("/swaps")
    } catch (error) {
      console.error("Error submitting review:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/swaps" className="flex items-center gap-2">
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
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-3xl">Leave a Review</CardTitle>
            <CardDescription>Share your experience working with Sarah Chen</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmitReview} className="space-y-8">
              {/* Partner Info */}
              <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 border border-border/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                  SC
                </div>
                <div>
                  <p className="font-semibold text-foreground">Sarah Chen</p>
                  <p className="text-sm text-muted-foreground">UI/UX Designer & Illustrator</p>
                </div>
              </div>

              {/* Rating */}
              <div className="space-y-4">
                <label className="text-sm font-medium text-foreground">How would you rate this swap?</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoverRating || rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <p className="text-sm text-muted-foreground">
                    {rating === 5 && "Excellent! This was a great experience."}
                    {rating === 4 && "Very good! I'd work with them again."}
                    {rating === 3 && "Good experience overall."}
                    {rating === 2 && "It was okay, but could be better."}
                    {rating === 1 && "Not satisfied with this swap."}
                  </p>
                )}
              </div>

              {/* Review Text */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Your Review</label>
                <textarea
                  placeholder="Share details about your experience, communication, quality of work, and more..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  required
                  className="w-full p-3 rounded-lg bg-input border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-32"
                />
                <p className="text-xs text-muted-foreground">{review.length}/500 characters</p>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground">What went well? (Optional)</label>
                <div className="space-y-2">
                  {["Communication", "Quality of Work", "Professionalism", "Timeliness", "Flexibility"].map(
                    (highlight) => (
                      <label key={highlight} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-border/50 bg-input"
                          defaultChecked={false}
                        />
                        <span className="text-sm text-foreground">{highlight}</span>
                      </label>
                    ),
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Link href="/swaps" className="flex-1">
                  <Button variant="outline" className="w-full border-border/50 bg-transparent">
                    Cancel
                  </Button>
                </Link>
                <Button
                  type="submit"
                  disabled={isSubmitting || rating === 0 || !review.trim()}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Submit Review"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Reviews Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Reviews for Sarah Chen</h2>
          <div className="space-y-4">
            {[
              {
                author: "John Developer",
                rating: 5,
                text: "Sarah is an amazing designer! She understood my vision perfectly and delivered exceptional work. Highly recommended!",
                date: "2 weeks ago",
              },
              {
                author: "Alex Designer",
                rating: 4,
                text: "Great communication and quality work. Would definitely work with Sarah again.",
                date: "1 month ago",
              },
            ].map((review, index) => (
              <Card key={index} className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-foreground">{review.author}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-foreground">{review.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

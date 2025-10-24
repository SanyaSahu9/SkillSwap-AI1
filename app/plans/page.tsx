"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, LogOut, Check, Coins } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const plans = [
  {
    id: "free",
    name: "Free Plan",
    price: "₹0",
    period: "Forever",
    description: "Perfect for getting started",
    features: [
      "3 free swaps per month",
      "Basic profile",
      "AI matching",
      "Community access",
      "Basic messaging",
      "Limited to 5 active swaps",
    ],
    cta: "Current Plan",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro Plan",
    price: "₹199",
    period: "per month",
    description: "For active skill exchangers",
    features: [
      "Unlimited swaps",
      "Advanced profile customization",
      "Priority AI matching",
      "Video call integration",
      "Advanced messaging & notifications",
      "Up to 20 active swaps",
      "Monthly SkillCoins bonus",
      "Priority support",
    ],
    cta: "Upgrade to Pro",
    highlighted: true,
  },
  {
    id: "business",
    name: "Business Plan",
    price: "₹499",
    period: "per month",
    description: "For teams and organizations",
    features: [
      "Everything in Pro",
      "Team management",
      "Custom branding",
      "Analytics dashboard",
      "Unlimited active swaps",
      "Dedicated account manager",
      "API access",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export default function PlansPage() {
  const router = useRouter()
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")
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

  const handleUpgrade = (planId: string) => {
    if (planId === "free") return

    // Simulate upgrade
    const updatedUser = {
      ...user,
      plan: planId,
      skillCoins: planId === "pro" ? (user.skillCoins || 0) + 100 : (user.skillCoins || 0) + 500,
    }
    localStorage.setItem("user", JSON.stringify(updatedUser))
    router.push("/dashboard")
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
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-muted-foreground mb-8">Choose the perfect plan for your skill-swapping journey</p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                billingCycle === "monthly"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                billingCycle === "yearly"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-500/20 text-green-700 px-2 py-1 rounded">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`border-border/50 transition-all ${
                plan.highlighted ? "ring-2 ring-blue-500 md:scale-105" : ""
              }`}
            >
              {plan.highlighted && (
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 text-center text-sm font-semibold">
                  Most Popular
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Pricing */}
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  onClick={() => handleUpgrade(plan.id)}
                  className={`w-full ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                      : "border-border/50 bg-transparent"
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>

                {/* Features */}
                <div className="space-y-3 pt-6 border-t border-border/50">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              {
                q: "Can I change my plan anytime?",
                a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
              },
              {
                q: "What are SkillCoins?",
                a: "SkillCoins are our internal currency used for premium swaps. Pro plan members get 100 bonus coins monthly, and Business plan members get 500.",
              },
              {
                q: "Do I lose my free swaps if I upgrade?",
                a: "No, your free swaps carry over. Pro and Business plans include unlimited swaps, so you'll have even more flexibility.",
              },
              {
                q: "Is there a free trial?",
                a: "Yes! Start with our Free Plan and upgrade anytime. No credit card required to get started.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, UPI, and digital wallets. All payments are secure and encrypted.",
              },
            ].map((faq, index) => (
              <Card key={index} className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* SkillCoins Info */}
        <Card className="border-border/50 mt-12 bg-gradient-to-r from-blue-500/10 to-purple-600/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Coins className="w-6 h-6 text-yellow-500" />
              About SkillCoins
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              SkillCoins are our premium currency for skill exchanges. Use them when you want to offer additional value
              beyond a direct skill swap.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                <p className="font-semibold text-foreground mb-2">Earn SkillCoins</p>
                <p className="text-sm text-muted-foreground">
                  Complete swaps, get positive reviews, and upgrade your plan
                </p>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                <p className="font-semibold text-foreground mb-2">Use SkillCoins</p>
                <p className="text-sm text-muted-foreground">
                  Offer them in job posts to attract more skilled partners
                </p>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                <p className="font-semibold text-foreground mb-2">Never Expire</p>
                <p className="text-sm text-muted-foreground">
                  Your SkillCoins never expire, use them whenever you want
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Users, Star, Gift, Handshake, Globe, Heart } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground text-balance">Exchange Skills, Not Money</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto">
              AI-powered skill matchmaking for students, freelancers, and creators. Find the perfect swap partner and
              grow together.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose SkillSwap AI?</h2>
          <p className="text-lg text-muted-foreground">Everything you need to exchange skills and grow your network</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature 1 */}
          <div className="p-6 rounded-xl border border-border/50 bg-card hover:border-border hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">AI Matchmaking</h3>
            <p className="text-muted-foreground">Smart algorithm finds the perfect skill swap partners for you</p>
          </div>

          {/* Feature 2 */}
          <div className="p-6 rounded-xl border border-border/50 bg-card hover:border-border hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mb-4">
              <Gift className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">SkillCoins System</h3>
            <p className="text-muted-foreground">Flexible credit currency for balanced exchanges</p>
          </div>

          {/* Feature 3 */}
          <div className="p-6 rounded-xl border border-border/50 bg-card hover:border-border hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Community Driven</h3>
            <p className="text-muted-foreground">Connect with students, freelancers, and creators worldwide</p>
          </div>

          {/* Feature 4 */}
          <div className="p-6 rounded-xl border border-border/50 bg-card hover:border-border hover:shadow-lg transition-all">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mb-4">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Verified Reviews</h3>
            <p className="text-muted-foreground">Build trust with transparent ratings and feedback</p>
          </div>
        </div>
      </section>

      {/* Vision & Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Vision</h2>
          <p className="text-lg text-muted-foreground">
            Building a global community where skills are currency and knowledge flows freely
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Vision 1 - Partnerships */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mx-auto mb-4">
              <Handshake className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Strategic Partnerships</h3>
            <p className="text-muted-foreground">
              We collaborate with educational institutions, companies, and creators to build a thriving ecosystem where
              skill exchange becomes the norm.
            </p>
          </div>

          {/* Vision 2 - Community */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Building Community</h3>
            <p className="text-muted-foreground">
              Our platform empowers individuals to connect, collaborate, and grow together. We foster a supportive
              environment where everyone's skills are valued.
            </p>
          </div>

          {/* Vision 3 - Global Impact */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Global Impact</h3>
            <p className="text-muted-foreground">
              We believe in democratizing access to learning and skill development worldwide, breaking down barriers and
              creating equal opportunities for all.
            </p>
          </div>
        </div>

        <div className="mt-12 p-8 bg-white rounded-xl border border-border/50">
          <div className="flex items-start gap-4">
            <Heart className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Our Commitment</h4>
              <p className="text-muted-foreground">
                We're committed to creating a platform that values every individual's unique skills and contributions.
                Through SkillSwap AI, we're building a world where knowledge is shared freely, opportunities are
                abundant, and communities thrive through meaningful connections and mutual growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-border/50 p-12 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">Ready to Start Swapping?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users exchanging skills and building meaningful connections. Get 3 free swaps when you
            sign up today.
          </p>
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-foreground">SkillSwap AI</span>
              </div>
              <p className="text-sm text-muted-foreground">Exchange skills, not money.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 SkillSwap AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { User, BookOpen, Coins } from "lucide-react"

export function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="sticky top-0 z-50 border-b border-blue-200 bg-blue-600 backdrop-blur supports-[backdrop-filter]:bg-blue-600/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Left */}
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg text-white flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white font-bold">
              S
            </div>
            <span className="hidden sm:inline">SkillSwap AI</span>
          </Link>

          <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
            <Link
              href="/profile-setup"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm ${
                isActive("/profile-setup")
                  ? "bg-blue-700 text-white font-medium"
                  : "text-white/70 hover:text-white hover:bg-blue-700/50"
              }`}
            >
              <User className="w-4 h-4" />
              Profile
            </Link>

            <Link
              href="/matches"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm ${
                isActive("/matches")
                  ? "bg-blue-700 text-white font-medium"
                  : "text-white/70 hover:text-white hover:bg-blue-700/50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Skills
            </Link>

            <Link
              href="/swaps"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm ${
                isActive("/swaps")
                  ? "bg-blue-700 text-white font-medium"
                  : "text-white/70 hover:text-white hover:bg-blue-700/50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Resume
            </Link>

            <Link
              href="/plans"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm ${
                isActive("/plans")
                  ? "bg-blue-700 text-white font-medium"
                  : "text-white/70 hover:text-white hover:bg-blue-700/50"
              }`}
            >
              <Coins className="w-4 h-4" />
              SkillCoins
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden sm:inline px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors text-sm font-medium"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 rounded-lg bg-white text-blue-600 hover:bg-white/90 transition-colors text-sm font-medium"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Upload, Plus, X } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ProfileSetupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    profileImage: "",
    tagline: "",
    bio: "",
    skills: [] as string[],
    wantToLearn: [] as string[],
  })
  const [newSkill, setNewSkill] = useState("")
  const [newLearn, setNewLearn] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const addSkill = () => {
    if (newSkill.trim()) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }))
      setNewSkill("")
    }
  }

  const addLearn = () => {
    if (newLearn.trim()) {
      setFormData((prev) => ({
        ...prev,
        wantToLearn: [...prev.wantToLearn, newLearn.trim()],
      }))
      setNewLearn("")
    }
  }

  const removeSkill = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }))
  }

  const removeLearn = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      wantToLearn: prev.wantToLearn.filter((_, i) => i !== index),
    }))
  }

  const handleComplete = () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}")
    const updatedUser = {
      ...user,
      ...formData,
    }
    localStorage.setItem("user", JSON.stringify(updatedUser))
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background p-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SkillSwap AI</span>
          </div>
          <div className="flex gap-2">
            {[1, 2].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  s <= step ? "bg-gradient-to-r from-blue-500 to-purple-600" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>

        {step === 1 ? (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
              <CardDescription>Tell us about yourself and what you can offer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Profile Picture</label>
                <div className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-border transition cursor-pointer">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Tagline</label>
                <Input
                  name="tagline"
                  placeholder="e.g., Full-stack developer & UI designer"
                  value={formData.tagline}
                  onChange={handleChange}
                  className="bg-input border-border/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Bio</label>
                <textarea
                  name="bio"
                  placeholder="Tell us about yourself, your experience, and what you're passionate about..."
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-input border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-24"
                />
              </div>

              <Button
                onClick={() => setStep(2)}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                Next: Add Skills
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-2xl">Your Skills</CardTitle>
              <CardDescription>What can you offer and what do you want to learn?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Skills You Can Offer</label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      placeholder="e.g., React, UI Design, Python"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addSkill()}
                      className="bg-input border-border/50"
                    />
                    <Button
                      onClick={addSkill}
                      variant="outline"
                      className="border-border/50 bg-transparent"
                      size="icon"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30"
                      >
                        <span className="text-sm text-foreground">{skill}</span>
                        <button
                          onClick={() => removeSkill(index)}
                          className="text-muted-foreground hover:text-foreground transition"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Skills You Want to Learn</label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      placeholder="e.g., Video Editing, Marketing, Graphic Design"
                      value={newLearn}
                      onChange={(e) => setNewLearn(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addLearn()}
                      className="bg-input border-border/50"
                    />
                    <Button
                      onClick={addLearn}
                      variant="outline"
                      className="border-border/50 bg-transparent"
                      size="icon"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.wantToLearn.map((skill, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30"
                      >
                        <span className="text-sm text-foreground">{skill}</span>
                        <button
                          onClick={() => removeLearn(index)}
                          className="text-muted-foreground hover:text-foreground transition"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setStep(1)} variant="outline" className="flex-1 border-border/50">
                  Back
                </Button>
                <Button
                  onClick={handleComplete}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                >
                  Complete Setup
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

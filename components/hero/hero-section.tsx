"use client"

import { Shield, BookOpen, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function HeroSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      {/* Hero Content */}
      <div className="container mx-auto px-4 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Insurance Made Simple for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Students</span>
          </h1>

          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Protect yourself with affordable micro-insurance plans starting at just ₹10/month. Learn, claim, and earn
            rewards while staying protected.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/auth">Get Started Free</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              <Link href="/learning">Learn More</Link>
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="border-0 shadow-lg bg-white/50 backdrop-blur">
            <CardContent className="p-6 text-center">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Affordable Protection</h3>
              <p className="text-muted-foreground">
                Micro-insurance plans from ₹10-50/month designed specifically for student budgets
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/50 backdrop-blur">
            <CardContent className="p-6 text-center">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Learn & Earn</h3>
              <p className="text-muted-foreground">
                Interactive lessons, quizzes, and badges to build your insurance knowledge
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/50 backdrop-blur">
            <CardContent className="p-6 text-center">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Instant Claims</h3>
              <p className="text-muted-foreground">
                Quick claim processing with blockchain transparency and 24/7 AI support
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary">10K+</div>
            <div className="text-sm text-muted-foreground">Students Protected</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-secondary">₹10</div>
            <div className="text-sm text-muted-foreground">Starting Price</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent">24/7</div>
            <div className="text-sm text-muted-foreground">AI Support</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">95%</div>
            <div className="text-sm text-muted-foreground">Claim Success</div>
          </div>
        </div>
      </div>
    </div>
  )
}

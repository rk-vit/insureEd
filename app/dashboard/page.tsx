"use client"
import { TopNav } from "@/components/navigation/top-nav"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { useRouter } from "next/navigation"
import { InsuranceCard } from "@/components/dashboard/insurance-card"
import {
  BookOpen,
  Heart,
  Smartphone,
  CreditCard,
  Award as IdCard,
  Plus,
  MessageCircle,
  Users,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const router = useRouter()

  const insurancePlans = [
    {
      icon: BookOpen,
      title: "Arrear Insurance",
      premium: "₹15/month",
      description: "Get financial support if you fail a subject. Covers re-exam fees and study materials.",
    },
    {
      icon: Heart,
      title: "Small Health Cover",
      premium: "₹25/month",
      description: "Coverage for common student health issues like fever, cold, food poisoning, and minor injuries.",
    },
    {
      icon: Smartphone,
      title: "Lost/Damaged Items",
      premium: "₹20/month",
      description: "Protection for your gadgets, books, and bicycle. Quick replacement or repair coverage.",
    },
    {
      icon: CreditCard,
      title: "Emergency Fund",
      premium: "₹30/month",
      description: "Instant payout for urgent financial needs. No questions asked, quick approval.",
    },
    {
      icon: IdCard,
      title: "ID Card & Canteen Wallet",
      premium: "₹10/month",
      description: "Replacement coverage for lost ID cards and canteen wallet refills.",
    },
    {
      icon: Plus,
      title: "More Coming Soon",
      premium: "TBA",
      description: "We are working on more student-focused insurance products. Stay tuned!",
      isComingSoon: true,
    },
  ]

  const handleClaim = (title: string) => {
    router.push(`/claims?plan=${encodeURIComponent(title)}`)
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopNav />

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-balance mb-2">Welcome back, Student!</h2>
          <p className="text-muted-foreground text-pretty">
            Your protection hub is ready. Explore our micro-insurance plans designed just for students.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Plans</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">+1 from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Savings</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹2,450</div>
              <p className="text-xs text-muted-foreground">Protected value</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Referrals</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">Friends protected</p>
            </CardContent>
          </Card>
        </div>

        {/* Insurance Plans Grid */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold mb-6">Available Insurance Plans</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {insurancePlans.map((plan, index) => (
              <InsuranceCard
                key={index}
                icon={plan.icon}
                title={plan.title}
                premium={plan.premium}
                description={plan.description}
                isComingSoon={plan.isComingSoon}
                onClaim={() => handleClaim(plan.title)}
              />
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-r from-secondary/10 to-secondary/5 border-secondary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-secondary" />
                Learning Hub
              </CardTitle>
              <CardDescription>
                Learn about insurance basics and earn rewards through our interactive lessons.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" onClick={() => router.push("/learning")}>
                Start Learning
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Need Help?
              </CardTitle>
              <CardDescription>
                Chat with our AI assistant for instant support with claims and enrollment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push("/chat")}>Start Chat</Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Refer Friends
              </CardTitle>
              <CardDescription>Invite friends and earn rewards when they sign up for insurance plans.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white bg-transparent"
                onClick={() => router.push("/referral")}
              >
                Start Referring
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}

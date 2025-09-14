"use client"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ReferralStats } from "@/components/referral/referral-stats"
import { ReferralLink } from "@/components/referral/referral-link"
import { ReferralHistory } from "@/components/referral/referral-history"
import { RewardTiers } from "@/components/referral/reward-tiers"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Gift, Users, TrendingUp } from "lucide-react"

export default function ReferralPage() {
  // Mock data - in real app, this would come from API
  const referralData = {
    totalReferrals: 8,
    activeReferrals: 5,
    totalRewards: 650,
    currentTier: "Silver",
    referralCode: "STUDENT2024",
    referralLink: "https://insured.app/join?ref=STUDENT2024",
  }

  const referralHistory = [
    {
      id: "1",
      friendName: "Alex Kumar",
      friendEmail: "alex@university.edu",
      signupDate: "2024-01-15",
      status: "rewarded" as const,
      reward: 75,
      planType: "Health Cover",
    },
    {
      id: "2",
      friendName: "Priya Sharma",
      friendEmail: "priya@college.edu",
      signupDate: "2024-01-18",
      status: "active" as const,
      reward: 75,
      planType: "Arrear Insurance",
    },
    {
      id: "3",
      friendName: "Rahul Patel",
      friendEmail: "rahul@institute.edu",
      signupDate: "2024-01-20",
      status: "pending" as const,
      reward: 0,
    },
    {
      id: "4",
      friendName: "Sneha Gupta",
      friendEmail: "sneha@university.edu",
      signupDate: "2024-01-22",
      status: "rewarded" as const,
      reward: 75,
      planType: "Emergency Fund",
    },
    {
      id: "5",
      friendName: "Arjun Singh",
      friendEmail: "arjun@college.edu",
      signupDate: "2024-01-25",
      status: "active" as const,
      reward: 75,
      planType: "Lost Items",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader onMenuClick={() => {}} />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={() => (window.location.href = "/dashboard")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h2 className="text-3xl font-bold text-balance mb-2">Referral Program</h2>
          <p className="text-muted-foreground text-pretty">
            Invite friends to InsureEd and earn rewards when they sign up for insurance plans.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <ReferralStats
            totalReferrals={referralData.totalReferrals}
            activeReferrals={referralData.activeReferrals}
            totalRewards={referralData.totalRewards}
            currentTier={referralData.currentTier}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Referral Link */}
          <ReferralLink referralCode={referralData.referralCode} referralLink={referralData.referralLink} />

          {/* How It Works */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-secondary" />
                How Referrals Work
              </CardTitle>
              <CardDescription>Earn rewards by helping friends get protected</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-medium">Share Your Link</h4>
                    <p className="text-sm text-muted-foreground">Send your unique referral link to friends</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-medium">Friend Signs Up</h4>
                    <p className="text-sm text-muted-foreground">They create an account using your link</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-medium">Both Get Rewards</h4>
                    <p className="text-sm text-muted-foreground">You earn ₹50-150 per successful referral</p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/10 p-4 rounded-lg">
                <h4 className="font-semibold text-secondary mb-2">Bonus Rewards!</h4>
                <p className="text-sm text-muted-foreground">
                  Earn tier bonuses and ongoing rewards when your referrals stay active with their insurance plans.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reward Tiers */}
        <div className="mb-8">
          <RewardTiers currentReferrals={referralData.totalReferrals} currentTier={referralData.currentTier} />
        </div>

        {/* Referral History */}
        <ReferralHistory referrals={referralHistory} />

        {/* Call to Action */}
        <Card className="mt-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Start Earning Today!
            </CardTitle>
            <CardDescription>
              Share InsureEd with your friends and help them get the protection they need while earning rewards.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "Join InsureEd - Student Insurance",
                      text: "Get affordable micro-insurance designed for students!",
                      url: referralData.referralLink,
                    })
                  }
                }}
              >
                Share Now
              </Button>
              <Button variant="outline" onClick={() => (window.location.href = "/learning")}>
                <TrendingUp className="h-4 w-4 mr-2" />
                Learn More About Insurance
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
